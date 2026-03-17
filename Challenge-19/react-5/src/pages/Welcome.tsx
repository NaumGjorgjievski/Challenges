import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";

const Welcome = () => {
  const provider = new GoogleAuthProvider();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="welcome-page">
      <div>
        <img src="../../public/images/heroBanner.jpeg" alt="" />
      </div>
      <div>
        <h1>Your fitness journey starts here</h1>
        <button className="login-button" onClick={handleLogin}>
          LOGIN
        </button>
      </div>
    </div>
  );
};

export default Welcome;
