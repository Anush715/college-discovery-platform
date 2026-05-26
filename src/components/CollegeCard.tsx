type CollegeCardProps = {
  name: string;
  location: string;
  courses: string;
  rating: number;
  onViewDetails: () => void;
};

export default function CollegeCard({
  name,
  location,
  courses,
  rating,
  onViewDetails,
}: CollegeCardProps) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>{location}</p>

      <p>{courses}</p>

      <h4>⭐ {rating}</h4>

      <button onClick={onViewDetails}>
        View Details
      </button>
    </div>
  );
}