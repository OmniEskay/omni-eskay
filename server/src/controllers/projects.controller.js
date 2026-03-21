const { fetchGitHubRepos } = require('../services/github.service');

const getProjects = async (req, res, next) => {
  try {
    const repos = await fetchGitHubRepos();
    res.json({ success: true, data: repos });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProjects };
