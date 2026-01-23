export default function Card({ item }) {
  return (
    <div className="flex-shrink-0 w-[280px] h-[370px] relative rounded-lg border-none shadow-xl overflow-hidden bg-white">
      
      <img
        className="w-full h-full object-cover"
        src={item.image}
        alt={item.title}
      />

      <div className="absolute bottom-4 left-4 text-center right-4 bg-white p-3 rounded-md shadow">
        <h1 className="text-lg font-semibold">{item.title}</h1>
        <p className="text-gray-600 text-sm">
          {item.price} · {item.location}
        </p>
      </div>

    </div>
  )
}
