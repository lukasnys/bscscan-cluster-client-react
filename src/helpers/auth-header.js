
export default authHeader = () => {
    const currentUser;
    if(currentUser && currentUser.token) {
        return { Authorization: `Bearer ${currentUser.token}`};
    } else {
        return {};
    }
}