function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-white">Apple E-Commerce</h2>
          <p className="mt-3 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint laudantium explicabo fuga obcaecati dignissimos velit quae culpa cumque, facere architecto fugiat dolore omnis ipsum nostrum animi alias magni praesentium accusantium.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

   
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">FAQs</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Wardha, Maharashtra</li>
            <li>9766575145</li>
            <li>akshaywadhi6@gmail.com</li>
          </ul>

        
        </div>

      </div>

 
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
        © Apple E-Commerce
      </div>
    </footer>
  );
}

export default Footer
