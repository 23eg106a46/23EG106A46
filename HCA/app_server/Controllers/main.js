const index = (req,res) => {
  res.render('index', { title: 'Lokesh Express App' });
};

module.exports = {
    index
};
