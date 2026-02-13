import MedicineCard from './MedicineCard';

export default function MedicineList({ medicines, onDelete }) {
  if (medicines.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-gray-500">No medicines added yet</p>
        <p className="text-gray-400 mt-2">Add your first medicine to get started</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      {medicines.map(medicine => (
        <MedicineCard
          key={medicine.id}
          medicine={medicine}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
