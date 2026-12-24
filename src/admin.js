function deleteUser(req, res) {
  db.users.remove(req.params.id);
  res.status(204).end();
}

module.exports = { deleteUser };
