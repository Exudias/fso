const Header = ({ title }) => <h1>{title}</h1>

const Part = ({ name, exercises}) => <p>{name} {exercises}</p>
const Content = ({ parts }) => {
  return <ul>
    { parts.map((part) => <Part key={part.id} name={part.name} exercises={part.exercises} />) }
  </ul>
};

const Total = ({ amount }) => <b>total of {amount} exercises</b>

const Course = ({ course }) => {
  const totalExercises = course.parts.reduce((sum, part) => sum + part.exercises, 0);
  
  return <>
    <Header title={course.name} />
    <Content parts={course.parts} />
    <Total amount={totalExercises} />
  </>
};

export default Course