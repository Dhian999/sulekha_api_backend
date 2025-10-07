const { Op } = require("sequelize");

/**
 * 
 * @param {string} filter
 * @param {string} dateFrom
 * @param {string} dateTo 
 * @returns {object|null}
 */
function buildDateFilter(filter, dateFrom, dateTo) {
  const today = new Date();

  if (!filter) return null;

  switch (filter) {
    case "today":
      return {
        [Op.gte]: new Date(today.setHours(0, 0, 0, 0))
      };

    case "lastWeek":
      const lastWeek = new Date();
      lastWeek.setDate(today.getDate() - 7);
      return { [Op.gte]: lastWeek };

    case "lastMonth":
      const lastMonth = new Date();
      lastMonth.setMonth(today.getMonth() - 1);
      return { [Op.gte]: lastMonth };

    case "custom":
      if (dateFrom && dateTo) {
        return {
          [Op.between]: [new Date(dateFrom), new Date(dateTo)]
        };
      }
      return null;

    default:
      return null;
  }
}

function parseSkills(skillsInput) {
  if (!skillsInput) return [];
  let skills = [];
  try {
    skills = JSON.parse(skillsInput);
    if (!Array.isArray(skills)) skills = [skills];
  } catch {
    skills = String(skillsInput)
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
  }
  return skills;
}

module.exports = { buildDateFilter, parseSkills };

