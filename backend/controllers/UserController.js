
const User = require("../models/User");

class ProfileInputError extends Error {}

const profileFields = new Set([
  "fullName",
  "college",
  "branch",
  "year",
  "bio",
  "location",
  "github",
  "linkedin",
  "portfolio",
  "skills",
  "interests",
  "projects",
  "achievements",
]);

const isValidUrl = (value) => {
  if (value === "") return true;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const normalizeStringList = (value, fieldName, maxItems = 40) => {
  if (!Array.isArray(value) || value.length > maxItems) {
    throw new ProfileInputError(`${fieldName} must be a list of up to ${maxItems} items`);
  }

  const items = value.map((item) => {
    if (typeof item !== "string" || item.trim().length > 50) {
      throw new ProfileInputError(`Each ${fieldName.toLowerCase()} item must be 50 characters or fewer`);
    }

    return item.trim();
  });

  return [...new Set(items.filter(Boolean))];
};

const normalizeShowcaseList = (value, type) => {
  const isProject = type === "project";
  const fieldName = isProject ? "projects" : "achievements";
  if (!Array.isArray(value) || value.length > 20) {
    throw new ProfileInputError(`${fieldName} must contain no more than 20 items`);
  }

  return value.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new ProfileInputError(`Each ${isProject ? "project" : "achievement"} must be an object`);
    }

    const titleKey = isProject ? "name" : "title";
    const title = typeof item[titleKey] === "string" ? item[titleKey].trim() : "";
    const description = typeof item.description === "string" ? item.description.trim() : "";
    if (!title || title.length > 120 || description.length > 1000) {
      throw new ProfileInputError(`${isProject ? "Project name" : "Achievement title"} is required and must be 120 characters or fewer; descriptions must be 1000 characters or fewer`);
    }

    if (isProject) {
      const technologies = item.technologies === undefined
        ? []
        : normalizeStringList(item.technologies, "Technologies", 20);
      const url = item.url === undefined ? "" : item.url;
      if (typeof url !== "string" || url.length > 2048 || !isValidUrl(url)) {
        throw new ProfileInputError("Project links must be valid HTTP or HTTPS URLs");
      }

      return { name: title, description, technologies, url: url.trim() };
    }

    return { title, description };
  });
};

const buildProfileUpdates = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ProfileInputError("A profile object is required");
  }

  const unknownFields = Object.keys(body).filter((key) => !profileFields.has(key));
  if (unknownFields.length > 0) {
    throw new ProfileInputError(`Unsupported profile field: ${unknownFields[0]}`);
  }

  const updates = {};
  const requiredTextFields = ["fullName", "college", "branch"];
  const textLimits = { fullName: 100, college: 120, branch: 100, bio: 500, location: 100 };
  const urlFields = ["github", "linkedin", "portfolio"];

  for (const field of requiredTextFields) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string" || !body[field].trim() || body[field].trim().length > textLimits[field]) {
        throw new ProfileInputError(`${field} is required and must be ${textLimits[field]} characters or fewer`);
      }
      updates[field] = body[field].trim();
    }
  }

  for (const field of ["bio", "location"]) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].trim().length > textLimits[field]) {
        throw new ProfileInputError(`${field} must be ${textLimits[field]} characters or fewer`);
      }
      updates[field] = body[field].trim();
    }
  }

  if (body.year !== undefined) {
    const year = Number(body.year);
    if (!Number.isInteger(year) || year < 1 || year > 4) {
      throw new ProfileInputError("Academic year must be an integer from 1 to 4");
    }
    updates.year = year;
  }

  for (const field of urlFields) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].length > 2048 || !isValidUrl(body[field].trim())) {
        throw new ProfileInputError(`${field} must be a valid HTTP or HTTPS URL`);
      }
      updates[field] = body[field].trim();
    }
  }

  for (const field of ["skills", "interests"]) {
    if (body[field] !== undefined) {
      updates[field] = normalizeStringList(body[field], field);
    }
  }

  if (body.projects !== undefined) {
    updates.projects = normalizeShowcaseList(body.projects, "project");
  }

  if (body.achievements !== undefined) {
    updates.achievements = normalizeShowcaseList(body.achievements, "achievement");
  }

  if (Object.keys(updates).length === 0) {
    throw new ProfileInputError("At least one profile field must be provided");
  }

  return updates;
};

// Get logged-in student's profile
const getUserProfile = async (req, res) => {
  try {
    // Find student using ID from verified JWT
    const user = await User.findById(req.user).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully!",
      user,
    });

  } catch (error) {
    console.error("Profile error:", error.message);

    res.status(500).json({
      message: "Server error while fetching profile",
    });
  }
};

// Update only editable profile fields for the authenticated student
const updateUserProfile = async (req, res) => {
  try {
    const updates = buildProfileUpdates(req.body);
    const user = await User.findById(req.user);

    if (!user) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    Object.assign(user, updates);
    await user.save();

    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json({
      message: "Profile updated successfully",
      user: safeUser,
    });
  } catch (error) {
    if (
      error instanceof ProfileInputError ||
      (error instanceof Error && error.name === "ValidationError")
    ) {
      return res.status(400).json({
        message: error.message,
      });
    }

    console.error(
      "Profile update error:",
      error instanceof Error ? error.message : String(error)
    );
    return res.status(500).json({
      message: "Server error while updating profile",
    });
  }
};

module.exports = { getUserProfile, updateUserProfile };
