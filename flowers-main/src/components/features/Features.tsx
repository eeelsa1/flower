const Features = () => {
  const features = [
    {
      title: "Fresh Daily Flowers",
      description: "Hand-picked flowers delivered to your doorstep every day."
    },
    {
      title: "Custom Bouquets",
      description: "Create your own unique flower arrangements."
    },
    {
      title: "Same Day Delivery",
      description: "Quick and reliable delivery service."
    }
  ]

  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Features
