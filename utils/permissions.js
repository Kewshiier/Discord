const { PermissionFlagsBits } = require("discord.js");

module.exports = {
  checkPermission: (member, permission) => {
    return member.permissions.has(permission);
  },

  isModerator: (member) => {
    const config = require("../config.json");
    return (
      member.roles.cache.some(
        (role) => role.name === config.moderatorRoleName
      ) || member.permissions.has(PermissionFlagsBits.ModerateMembers)
    );
  },

  isAdmin: (member) => {
    return member.permissions.has(PermissionFlagsBits.Administrator);
  },
};
