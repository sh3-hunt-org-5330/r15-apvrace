function deleteUser(req, res) {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).end();
  }
  db.users.remove(req.params.id);
  res.status(204).end();
}

module.exports = { deleteUser };
