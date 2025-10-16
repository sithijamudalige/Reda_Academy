import React from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import axios from "axios";

function GoogleLoginButton() {
  const handleSuccess = async (credentialResponse) => {
    try {
      const id_token = credentialResponse.credential; // <-- the Google ID token

      // Send the token to your Flask backend
      const res = await axios.post("http://127.0.0.1:5000/api/google-login", 
        { id_token },
        { withCredentials: true }
      );

      // Save JWT and role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      alert(`Logged in as ${res.data.role}`);
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <GoogleOAuthProvider clientId="39803051084-1eo1jevv28g9ejjoeusb4nuho5d426n0.apps.googleusercontent.com">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </GoogleOAuthProvider>
  );
}

export default GoogleLoginButton;
