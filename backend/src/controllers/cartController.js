const saveCart = async (req, res) => {
  const cart = req.body;

  console.log("Pedido recibido:");
  console.log(cart);

  res.status(200).json({
    message: "Carrito recibido correctamente"
  });
};

module.exports = {
  saveCart
};