import { useEffect }from 'react'
import { useSubjectContext } from '../hooks/useSubjectContext'

//components 
import SubjectDetails from '../components/subjectDetails'
import SubjectForm from '../components/subjectForm'

const Home = () => { 
  const {subjects, dispatch} = useSubjectContext()

useEffect(() => {
  const fetchSubjects = async () => {
    try {
    const response = await fetch('https://ipd-g7y2.onrender.com/api/subject')
    
    const json = await response.json()

    if (response.ok) {
      dispatch({type: 'SET_SUBJECTS', payload: json})
    }
    }
    catch (error){
      console.error(error)
    }

  }

  
  fetchSubjects()
}, [])

  return (
    <div className="home">
      <div className="subjects">
        {subjects && subjects.map((subject) => (
          <SubjectDetails key={subject._id} subject={subject} />
        ))}
      </div>
      <SubjectForm/>
      <p>Add a subject</p>
    </div>
  )

}

export default Home

