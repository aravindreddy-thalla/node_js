const signup = (req, res) => {
    const {name, email, password} = req.body;

    if(!name || !email || !password) {
        return res.status(400).json({success: false, message: "All fields are required"})
    }
    
    // const isExistedInDb =  

}

const login = (req, res) => {
  
}

const logout = (req, res) => {
   
}

export {
    signup,
    login,
    logout
}