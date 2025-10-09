import { FaClock, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import Text from '../ui/Text';
const EventCard = () => {
  return (
    <>
      <section className="px-20 py-28 ">
        <div className='text-center'>
          <Text variant='span'>
            What We Are Doing
          </Text>
        </div>
        <div>
          <h2 className="text-[42px] text-[#072366] block font-[800] text-center">We Are In A Mission To </h2>
          <h2 className="text-[42px] text-[#072366] block font-[800] text-center">Help The Helpless</h2>
        </div>
        <div className="mt-12 flex  items-center bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto hover:shadow-lg transition">
          <div className="">
            <img
              src="/socialEvents2.png.webp"
              alt="Event"
              className="w-40 object-cover"
            />
          </div>
          <div className="w-2/3 flex flex-col  px-6 py-4">
            <h3 className="text-2xl font-semibold text-gray-800  mb-8">
              Free Health Check-up Camp
            </h3>
            <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 justify-center">
                <FaClock className="text-sky-600" />
                <span>10:00 AM – 2:00 PM</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaCalendarAlt className="text-sky-600" />
                <span>August 10, 2025</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaMapMarkerAlt className="text-sky-600" />
                <span>Community Hall, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 flex  items-center bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto hover:shadow-lg transition">
          <div className="">
            <img
              src="/socialEvents2.png.webp"
              alt="Event"
              className="w-40 object-cover"
            />
          </div>
          <div className="w-2/3 flex flex-col  px-6 py-4">
            <h3 className="text-2xl font-semibold text-gray-800  mb-8">
              Free Health Check-up Camp
            </h3>
            <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 justify-center">
                <FaClock className="text-sky-600" />
                <span>10:00 AM – 2:00 PM</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaCalendarAlt className="text-sky-600" />
                <span>August 10, 2025</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaMapMarkerAlt className="text-sky-600" />
                <span>Community Hall, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 flex  items-center bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto hover:shadow-lg transition">
          <div className="">
            <img
              src="/socialEvents2.png.webp"
              alt="Event"
              className="w-40 object-cover"
            />
          </div>
          <div className="w-2/3 flex flex-col  px-6 py-4">
            <h3 className="text-2xl font-semibold text-gray-800  mb-8">
              Free Health Check-up Camp
            </h3>
            <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 justify-center">
                <FaClock className="text-sky-600" />
                <span>10:00 AM – 2:00 PM</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaCalendarAlt className="text-sky-600" />
                <span>August 10, 2025</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <FaMapMarkerAlt className="text-sky-600" />
                <span>Community Hall, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>

  );
};

export default EventCard;
