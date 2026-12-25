
const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config();

const db =  mysql.createPool({
    host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB,
            connectionLimit: 10,
            waitForConnections: true
        });

    async function getusers(){
        try{
            const [row,col]= await db.execute("select * from users")
            console.log(row)

        }catch(err){
        console.log("erroe",err.message)


    }
    
}

async function getusersbyid(user_id){
    try{
const sql= "select* from users where user_id=?";
const[result]= await db.execute(sql,[user_id])
  return result


}
catch(err){
    console.log(err)

 

}
}


async function getusersbyemail(email){
    try{
const sql= "select* from users where email=?";
const[result1]= await db.execute(sql,[email])
  return result1


}
catch(err){
    console.log(err)

    

}
}

async function createUser(name, email, password, phone, designation, role, status) {
    const sql = `
        INSERT INTO users
        (name, email, password, phone, designation, role, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    try {
        const [result] = await db.execute(sql, [
            name, email, password, phone, designation, role, status
        ]);

        return result;

    } catch (err) {
        console.log("Create User Error:", err.message);
        throw err;
    }
}


  async function deleteUser(id) {
    try{
    const sql = `
       delete from users where
         user_id = ?
    `;

    
        const [result2] = await db.execute(sql, [id]);
        return result2.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}






async function main() {

    try{
   

    await getusers();

      //byid
    const res3= await getusersbyid(3);
      console.log(res3);

     //byemail
     const res4= await getusersbyemail("rohan@example.com")
      console.log(res4);

    /*
       const res5 = await createUser(
            "Sahil",
            "sk@gmail.com",
            "sk_demo",
            "9292929292",
            "Director",
            "Staff",
            "Active"
        );

        console.log("Rows inserted:", res5.affectedRows);
        console.log("Generated User ID:", res5.insertId);

      
            */
       
         const res6 = await deleteUser(9);

           console.log(res6);

      
        


   
    }catch(err){
        console.log(err.message)

    }finally{
          db.end();
    }

}

main();



