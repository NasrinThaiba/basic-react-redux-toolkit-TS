import { useAppDispatch, useAppSelector } from "./hooks";
import { increment, decrement, incrementByAmount } from "./slice/counter/counterSlice";
import { setUser, clearUser } from "./slice/user/userSlice";

function App() {
  const count = useAppSelector((state) => state.counter.value);
  const user = useAppSelector((state) => state.user);

  const dispatch = useAppDispatch();

  return (
    <div style={{ padding: 20 }}>
      <h2>Counter: {count}</h2>

      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(4))}>Increment by 4</button>

      <hr />

      <h2>User</h2>
      <p>Name: {user.username}</p>
      <p>Age: {user.age}</p>

      <button
        onClick={() =>dispatch(setUser({ username: "Nasrin", age: 22 }))}>
        Set User
      </button>

      <button onClick={() => dispatch(clearUser())}>
        Clear User
      </button>
    </div>
  );
}

export default App;