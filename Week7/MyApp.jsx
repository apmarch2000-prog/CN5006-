// Task 1: Functional component using properties (props)
// The Welcome component receives a "name" prop and displays it.
function Welcome(props) {
  return (
    <div>
      <h1>Hello, {props.name}</h1>
    </div>
  );
}

export default Welcome;
