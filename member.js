function skillsMember() {
  return {
    getSkills: function (memberId) {
      return fetch(`/api/members/${memberId}/skills`);
    }
  };
}

