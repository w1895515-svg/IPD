const Subject = () => {
  const subjects = [
    {
      id: 1,
      name: 'Mathematics',
      description: 'Algebra, Geometry, Calculus',
    },
    {
      id: 2,
      name: 'Science',
      description: 'Physics, Chemistry, Biology',
    },
    {
      id: 3,
      name: 'English',
      description: 'Grammar, Writing, Literature',
    },
    {
      id: 4,
      name: 'History',
      description: 'World & Modern History',
    },
    {
        id: 5, 
        name: 'Geography',
        description: 'Human Geography & physical Geography',
    },
    {
        id: 6,
        name: 'Spanish',
        description: 'reading, writing',
    },

      {
        id: 7,
        name: 'French',
        description: 'reading, writing',
    },

      {
        id: 8,
        name: 'computer science',
        description: 'binary',
    },
  ]

  return (
    <div className="subjects-page">
      <h2>Subjects</h2>

      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div key={subject.id} className="subject-card">
            <h3>{subject.name}</h3>
            <p>{subject.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Subject
