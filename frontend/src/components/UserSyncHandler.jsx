 import { useContext, useEffect, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext.jsx";
import axios from "axios";
import toast from "react-hot-toast";

const UserSynchHandler = () => {
  const [synced, setSynced] = useState(false);
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const { baseURL } = useContext(AppContext);

  useEffect(() => {
        const saveUser = async () => {
            console.log(" Attempting to sync user...");
            if (!isLoaded || !isSignedIn || synced) {
                console.log("Conditions not met:", { isLoaded, isSignedIn, synced });
                return;
            }
            try {
                const token = await getToken();
                const userData ={
                    clerkId:user.id,
                    email:user.primaryEmailAddress.emailAddress,
                    firstName:user.firstName,
                    lastName:user.lastName,
                    photoUrl:user.imageUrl
                }
                 console.log(" Sending user data to backend:", userData);
                await axios.post(baseURL+"/users",userData,{headers:{Authorization:`Bearer ${token}`}});
                setSynced(true);
                console.log("✅ User synced successfully.");
            }catch(error){
                toast.error(error.message);
                console.error("❌ User sync failed:", error)
            }
        }
        saveUser();
    }, [isLoaded, isSignedIn, synced]);
    return null;
}

export default UserSynchHandler;
