// Importa o logótipo do React (usado nas cards dos cursos e exemplos)
import reactLogo from "../assets/react.svg";

/* LISTA PRINCIPAL DE CONCEITOS BASE (usada em Courses.jsx)*/
export const CORE_CONCEPTS = [
  {
    image: reactLogo,
    title: "Components",
    description:
      "The core UI building block - compose the user interface by combining multiple components.",
  },
  {
    image: reactLogo,
    title: "JSX",
    description:
      "Return (potentially dynamic) HTML(ish) code to define the actual markup that will be rendered.",
  },
  {
    image: reactLogo,
    title: "Props",
    description:
      "Make components configurable (and therefore reusable) by passing input data to them.",
  },
  {
    image: reactLogo,
    title: "State",
    description:
      "React-managed data which, when changed, causes the component to re-render & the UI to update.",
  },
  {
    image: reactLogo,
    title: "Hooks",
    description:
      "Special functions like useState and useEffect that let you use React features in functional components.",
  },
  {
    image: reactLogo,
    title: "Routing",
    description:
      "Use React Router to create multi-page experiences with clean URLs and shared layouts.",
  },
];

/* OBJETO DE EXEMPLOS (usado em ReactSubject.jsx) */
export const EXAMPLES = {
  components: {
    title: "Components",
    description:
      "Components are the building blocks of React applications. Each one controls a small part of the UI and can be reused independently.",
    code: `
    function Welcome() {
      return <h1>Hello, World!</h1>;
    }`,
  },
  jsx: {
    title: "JSX",
    description:
      "JSX lets you write HTML inside JavaScript. It makes defining React elements more intuitive and declarative.",
    code: `
    <div>
      <h1>Welcome {userName}</h1>
      <p>Time to learn React!</p>
    </div>`,
  },
  props: {
    title: "Props",
    description:
      "Props let you pass data from parent to child components, making components reusable and dynamic.",
    code: `
    function Welcome(props) {
      return <h1>Hello, {props.name}</h1>;
    }`,
  },
  state: {
    title: "State",
    description:
      "State is data managed inside a component that can change over time, triggering re-renders and UI updates.",
    code: `
    function Counter() {
      const [count, setCount] = useState(0);

      function increment() {
        setCount(count + 1);
      }

      return (
        <div>
          <p>{count}</p>
          <button onClick={increment}>Add One</button>
        </div>
      );
    }`,
  },
};

