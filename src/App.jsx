import { useSelector, useDispatch } from 'src/redux';
import { increment, decrement, reset } from './redux/slices/exampleSlice';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img src={reactLogo} className="logo react" alt="React logo" />
                </a>
            </div>

            <h1>Redux Toolkit + React</h1>

            <div className="card">
                <button onClick={() => dispatch(increment())}>
                    count is {count}
                </button>

                <button onClick={() => dispatch(decrement())}>
                    -
                </button>

                <button onClick={() => dispatch(reset())}>
                    reset
                </button>
            </div>

            <p className="read-the-docs">
                This project uses Redux Toolkit as global state
            </p>
        </>
    )
}

export default App
