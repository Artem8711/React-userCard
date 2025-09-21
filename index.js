const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

function App() {
  return (
    <>
      <UserCardAllInfo />
    </>
  );
}

function UserCardAllInfo() {
  const user = {
    Name: 'Vasya',
    Age: 48,
    City: 'Kyiv',
    MaritalStatus: 'Married',
    WorkExperience: '2 years',
    Profession: 'Engineer',
    // Working avatar link
    Img: 'https://randomuser.me/api/portraits/men/32.jpg',
    gender: 'male'
  };

  const isGender = {
    color: user.gender === 'male' ? 'black' : 'grey'
  };

  return (
    <div className="user-card">
      <img src={user.Img} alt="User" />
      <h2 style={isGender}>{user.Name}</h2>
      <p>Age: {user.Age}</p>
      <p>City: {user.City}</p>
      <p>Experience: {user.WorkExperience}</p>
      <p>Marital status: {user.MaritalStatus}</p>
      <p>Profession: {user.Profession}</p>
    </div>
  );
}
