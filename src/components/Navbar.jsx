function Navbar({ totalItems, openCart }) {
  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">My Store</h1>

      <button
        onClick={openCart}
        className="bg-green-500 text-white px-4 py-2 rounded-lg"
      >
         View my cart ({totalItems})
      </button>
    </div>
  );
}

export default Navbar;
