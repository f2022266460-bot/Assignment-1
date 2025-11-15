function Intro({ name, title, contact, avatar }) {
    return (
      <header className="bg-white shadow p-6 rounded-lg flex gap-6 items-center">
        <img src={avatar} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{name}</h1>
          <p className="text-gray-600">{title}</p>
          <div className="mt-2 text-sm text-gray-700">
            <div>{contact.email}</div>
            <div>{contact.phone}</div>
            <div>{contact.location}</div>
          </div>
        </div>
      </header>
    );
  }

  export default Intro;