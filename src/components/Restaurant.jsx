import images from '../assets';

const Restaurant = () => {
  return (
    <section id="restaurant" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="font-tertiary uppercase text-[15px] tracking-[6px]">
            Fine Dining
          </p>
          <h2 className="font-primary text-[45px] mb-6">Our Restaurant</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Restaurant Image */}
          <div className="relative">
            <div className="h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src={images.RestaurantImg}
                alt="Restaurant"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Restaurant Information */}
          <div>
            <h3 className="h3 mb-6">Exquisite Dining Experience</h3>
            <p className="text-gray-600 mb-6">
              Experience culinary excellence at our award-winning restaurant.
              Our expert chefs create unforgettable dishes using the finest
              local and international ingredients. From breakfast to dinner,
              every meal is crafted with passion and attention to detail.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Breakfast: 6:30 AM - 10:30 AM</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Lunch: 12:00 PM - 2:30 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Dinner: 6:00 PM - 10:00 PM</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">International Cuisine</h4>
                <p className="text-sm text-gray-600">
                  Diverse menu from around the world
                </p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">Fine Wine Selection</h4>
                <p className="text-sm text-gray-600">
                  Curated wine list with expert sommeliers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Restaurant;
