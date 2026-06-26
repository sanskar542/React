import { useRef, useState } from "react";
import Webcam from "react-webcam";
import "./App.css";

function App() {
  const webcamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  const startCamera = () => {
    setCapturedImage(null);
    setCameraOn(true);
    setMessage("");
  };

  const stopCamera = () => {
    if (webcamRef.current?.video?.srcObject) {
      const tracks = webcamRef.current.video.srcObject.getTracks();

      tracks.forEach((track) => track.stop());
    }

    setCameraOn(false);
  };

  const captureFace = () => {
    if (!webcamRef.current) {
      setMessage("Please start camera first.");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      setMessage("Unable to capture image.");
      return;
    }
    setCapturedImage(imageSrc);
    stopCamera();

    setMessage("Face captured successfully.");
  };

  const registerUser = () => {
    if (!name || !mobile || !email) {
      setMessage("Please fill all details.");
      return;
    }

    if (!capturedImage) {
      setMessage("Please capture face image.");
      return;
    }

    const userData = {
      name,
      mobile,
      email,
      faceImage: capturedImage,
    };

    localStorage.setItem(
      "registeredUser",
      JSON.stringify(userData)
    );

    setMessage("Registration Successful.");
  };

  const unlockUser = () => {
    const user = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!user) {
      setMessage("No registered user found.");
      return;
    }

    if (!capturedImage) {
      setMessage("Please capture face image first.");
      return;
    }

    // Temporary image comparison
    if (user.faceImage === capturedImage) {
      setMessage(`Welcome ${user.name}. Face Verified.`);
    } else {
      setMessage("Face Not Recognized.");
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setMessage("");
    setCameraOn(true);
  };

  return (
    <div className="container">
      <h1>Facial Recognition System</h1>

      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Mobile Number</label>
        <input
          type="text"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email ID</label>
        <input
          type="email"
          placeholder="Enter Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {!cameraOn && !capturedImage && (
        <button
          className="start-btn"
          onClick={startCamera}
        >
          Start Camera
        </button>
      )}

      {cameraOn && (
        <>
          <div className="camera-section">
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              videoConstraints={{
                width: 640,
                height: 480,
                facingMode: "user",
              }}
              className="webcam"
            />
          </div>

          <button
            className="capture-btn"
            onClick={captureFace}
          >
            Capture Face
          </button>
        </>
      )}

      {capturedImage && (
        <div className="preview-section">
          <h3>Captured Face</h3>

          <img
            src={capturedImage}
            alt="Captured Face"
          />

          <button
            className="retake-btn"
            onClick={retakePhoto}
          >
            Retake Photo
          </button>
        </div>
      )}

      <div className="bottom-buttons">
        <button
          className="register-btn"
          onClick={registerUser}
        >
          Register
        </button>

        <button
          className="unlock-btn"
          onClick={unlockUser}
        >
          Unlock
        </button>
      </div>

      {message && (
        <div className="message">
          {message}
        </div>
      )}
    </div>
  );
}

export default App;