const PeopleCard = ({ person }) => {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 text-center border hover:shadow-md transition">
      <img
        src={person.image}
        alt={person.name}
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />

      <h3 className="font-semibold">{person.name}</h3>
      <p className="text-sm text-gray-500">{person.role}</p>

      <div className="flex justify-center gap-2 mt-3">
        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
        <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default PeopleCard;