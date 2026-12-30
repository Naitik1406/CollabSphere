const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const express = require("express");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "profile-api-test-secret";

const storedUser = {
  _id: "student-123",
  fullName: "Ada Student",
  email: "ada@example.com",
  password: "hashed-password",
  college: "Example University",
  branch: "Computer Science",
  year: 2,
  skills: ["JavaScript"],
  interests: ["Hackathons"],
  projects: [],
  achievements: [],
};

const fakeUserModel = {
  findById(id) {
    if (id !== storedUser._id) return null;

    const document = {
      ...storedUser,
      async select() {
        const { password, ...safeUser } = this.toObject();
        return safeUser;
      },
      async save() {
        for (const [key, value] of Object.entries(this)) {
          if (key !== "select" && key !== "save" && key !== "toObject") {
            storedUser[key] = value;
          }
        }
      },
      toObject() {
        const { select, save, toObject, ...plainUser } = this;
        return { ...plainUser };
      },
    };
    return document;
  },
};

const modelPath = require.resolve("../models/User");
require.cache[modelPath] = {
  id: modelPath,
  filename: modelPath,
  loaded: true,
  exports: fakeUserModel,
  children: [],
  paths: [],
};

const userRoutes = require("../routes/userRoutes");
const app = express();
app.use(express.json());
app.use("/api/users", userRoutes);

let server;
let baseUrl;
const token = jwt.sign({ id: storedUser._id }, process.env.JWT_SECRET);

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("profile API authenticates, returns safe profile data, and updates only allowed fields", async () => {
  const unauthorized = await fetch(`${baseUrl}/api/users/profile`);
  assert.equal(unauthorized.status, 401);
  const invalidToken = await fetch(`${baseUrl}/api/users/profile`, {
    headers: { Authorization: "Bearer invalid-token" },
  });
  assert.equal(invalidToken.status, 401);

  const authorization = { Authorization: `Bearer ${token}` };
  const profileResponse = await fetch(`${baseUrl}/api/users/profile`, {
    headers: authorization,
  });
  assert.equal(profileResponse.status, 200);
  const profileBody = await profileResponse.json();
  assert.equal(profileBody.user.email, storedUser.email);
  assert.equal("password" in profileBody.user, false);

  const updateResponse = await fetch(`${baseUrl}/api/users/profile`, {
    method: "PUT",
    headers: { ...authorization, "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Ada Lovelace",
      year: 3,
      bio: "Building tools for students.",
      skills: ["React", "TypeScript"],
      github: "https://github.com/ada",
      projects: [{
        name: "Study Circle",
        description: "A collaboration app.",
        technologies: ["React"],
        url: "https://example.com/study-circle",
      }],
      achievements: [{ title: "Hackathon finalist", description: "Regional event." }],
    }),
  });
  assert.equal(updateResponse.status, 200);
  const updatedBody = await updateResponse.json();
  assert.equal(updatedBody.user.fullName, "Ada Lovelace");
  assert.deepEqual(updatedBody.user.skills, ["React", "TypeScript"]);
  assert.equal(updatedBody.user.projects[0].name, "Study Circle");
  assert.equal("password" in updatedBody.user, false);

  const rejectedUpdate = await fetch(`${baseUrl}/api/users/profile`, {
    method: "PUT",
    headers: { ...authorization, "Content-Type": "application/json" },
    body: JSON.stringify({ email: "changed@example.com", fullName: "Unauthorized edit" }),
  });
  assert.equal(rejectedUpdate.status, 400);
  assert.equal(storedUser.email, "ada@example.com");
  assert.equal(storedUser.fullName, "Ada Lovelace");

  const invalidYear = await fetch(`${baseUrl}/api/users/profile`, {
    method: "PUT",
    headers: { ...authorization, "Content-Type": "application/json" },
    body: JSON.stringify({ year: 5 }),
  });
  assert.equal(invalidYear.status, 400);
});
