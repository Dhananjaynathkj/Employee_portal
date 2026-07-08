// src/components/Loader.jsx

function Loader() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default Loader;