// { id, name, username, email, phone, website, company: { name } }
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}


// { id, userId, title, body }
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const BASE_URL = "https://jsonplaceholder.typicode.com";


// - Fetch all users from the API
// - Check response.ok and throw on error
// - Return typed User array
export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users`);
  
  // Check if the response is successful; otherwise, throw an error.
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  
  return response.json();
}


// - Fetch a single user
// - Return null if not found (404)
export async function fetchUser(id: number): Promise<User | null> {
  const response = await fetch(`${BASE_URL}/users/${id}`);
  
  // If user is not found (404), return null as required.
  if (response.status === 404) {
    return null;
  }
  
  if (!response.ok) {
    throw new Error(`Failed to fetch user with id: ${id}`);
  }
  
  return response.json();
}


// - Fetch all posts by a specific user
// - Return typed Post array
export async function fetchUserPosts(userId: number): Promise<Post[]> {
  const response = await fetch(`${BASE_URL}/users/${userId}/posts`);
  
  // Check response status; throw an error if it fails.
  if (!response.ok) {
    throw new Error(`Failed to fetch posts for user: ${userId}`);
  }
  
  return response.json();
}