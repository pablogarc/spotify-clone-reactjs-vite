const Greeting = () => {
  const currentTime = new Date();
  const currentHour = currentTime.getHours();

  let greeting = "";

  if (currentHour < 12) greeting = "Good Morning";
  else if (currentHour < 18) greeting = "Good Afternoon";
  else greeting = "Good Night";

  return (
    <div>
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{greeting}</h1>
      <p className="mt-2 text-sm text-white/65 sm:text-base">Your soundtrack for right now.</p>
    </div>
  );
};

export default Greeting;
