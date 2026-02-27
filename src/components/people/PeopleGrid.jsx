import PeopleCard from "./PeopleCard";

const PeopleGrid = ({ people }) => {
  return (
    <div className="grid grid-cols-4 gap-6 mt-6">
      {people.map((person, index) => (
        <PeopleCard key={index} person={person} />
      ))}
    </div>
  );
};

export default PeopleGrid;