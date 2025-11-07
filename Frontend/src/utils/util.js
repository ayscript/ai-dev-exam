function validateCredentials(email, password) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return { valid: false, message: "Invalid email format" };
    }

    if (password.length < 6) {
        return { valid: false, message: "Password must be at least 6 characters" };
    }

    return { valid: true, message: "Valid credentials" };
}

export {validateCredentials}