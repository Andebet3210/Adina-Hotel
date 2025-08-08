import images from '../assets';

const Spa = () => {
  return (
    <section id="spa" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="font-tertiary uppercase text-[15px] tracking-[6px]">
            Wellness & Relaxation
          </p>
          <h2 className="font-primary text-[45px] mb-6">Spa & Wellness</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Spa Information */}
          <div>
            <h3 className="h3 mb-6">Rejuvenate Your Body & Mind</h3>
            <p className="text-gray-600 mb-6">
              Escape to our luxurious spa and wellness center where tranquility
              meets luxury. Our expert therapists provide a range of treatments
              designed to relax, rejuvenate, and restore your natural balance.
              Experience ultimate relaxation in our serene environment.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Swedish Massage - 60 min</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Hot Stone Therapy - 90 min</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Facial Treatments - 45 min</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Sauna & Steam Room Access</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold mb-2">Opening Hours</h4>
                <p className="text-sm text-gray-600">Daily 8:00 AM - 8:00 PM</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold mb-2">Advance Booking</h4>
                <p className="text-sm text-gray-600">
                  Recommended for all treatments
                </p>
              </div>
            </div>
          </div>

          {/* Spa Image */}
          <div className="relative">
            <div className="h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src={images.SpaImg}
                alt="Spa & Wellness"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spa;
