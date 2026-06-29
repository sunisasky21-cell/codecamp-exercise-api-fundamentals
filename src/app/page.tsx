// Import fetchUsers from @/lib/api
import { fetchUsers } from "@/lib/api"; 

// Import Link from next/link
import Link from "next/link"; 

// Implement this Server Component
export default async function HomePage() {
  // - Call fetchUsers() (this is a Server Component, so you can await directly)
  const users = await fetchUsers(); 

  return (
    <div>
      <h2>Users</h2>
      
      {/* Container to hold user cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
        {/* - แสดงผลข้อมูลผู้ใช้แต่ละคนเป็นกล่อง (Card) ประกอบด้วย: ชื่อ, อีเมล, ชื่อบริษัท */}
        {/* - ครอบแต่ละกล่อง (Card) ด้วย Link เพื่อเชื่อมโยงไปยังหน้า /users/[id] */}
        {users.map((user: any) => (
          <Link href={`/users/${user.id}`} key={user.id} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', cursor: 'pointer' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>{user.name}</h3>
              <p style={{ margin: '0 0 4px 0' }}><strong>Email:</strong> {user.email}</p>
              <p style={{ margin: '0' }}><strong>Company:</strong> {user.company?.name || user.companyName || 'N/A'}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}