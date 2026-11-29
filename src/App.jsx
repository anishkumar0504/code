// const CODE = `
// =============================
//        AWS RDS PRACTICAL
// =============================

// sudo apt update
// sudo apt install mysql-client -y

// wget https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem

// ls -l global-bundle.pem

// //from the rds code not this one
// mysql -h <RDS-ENDPOINT> -P 3306 -u admin -p --ssl-ca=global-bundle.pem --ssl-mode=VERIFY_IDENTITY

// CREATE DATABASE anishdb;

// USE anishdb;

// CREATE TABLE students (
//     id INT PRIMARY KEY AUTO_INCREMENT,
//     name VARCHAR(100),
//     email VARCHAR(100),
//     course VARCHAR(50)
// );

// INSERT INTO students (name, email, course)
// VALUES
// ('Anish', 'anish@gmail.com', 'Cloud Computing'),
// ('Sujal', 'sujal@gmail.com', 'AWS'),
// ('Amit', 'amit@gmail.com', 'DevOps');

// SELECT * FROM students;

// SHOW DATABASES;

// SHOW TABLES;

// DESCRIBE students;

// SHOW STATUS LIKE 'Ssl_cipher';


// =============================
//        EBS RESIZING
// =============================

// lsblk

// sudo apt update
// sudo apt install -y cloud-guest-utils
// sudo growpart /dev/nvme0n1 1
// sudo resize2fs /dev/nvme0n1p1

// df -h /
// lsblk


// =============================
//    S3 STATIC SITE HOSTING
// =============================

// //hosting static site from the s3 bkt policy
// {
//   "Version": "2012-10-17",
//   "Statement": [
//     {
//       "Sid": "PublicReadGetObject",
//       "Effect": "Allow",
//       "Principal": "*",
//       "Action": "s3:GetObject",
//       "Resource": "arn:aws:s3:::anish-2503-s3-static-website/*"
//     }
//   ]
// }
// `;

// Images live in the /public folder: Mux8x1_1.png ... Mux8x1_4.png
// If your files use another extension (.jpg, .jpeg, .svg), change EXT below.
import Mux8x1 from "./8x1mux.jsx";
import ALU_4Bit from "./ALU_4Bit.jsx";
import Updowncounter from "./assets/Updowncounter.jsx";
import FourBitadder from "./FourBitadder.jsx";
import Shifter_8bit from "./Shifter_8bit.jsx";

export default function App() {
  return (
    <>
      <style>{`
        html, body { margin: 0; background: #000; }
        #root { max-width: none; margin: 0; padding: 0; text-align: left; }
      `}</style>

      <Mux8x1 />
      <ALU_4Bit/>
      <Shifter_8bit/>
      <Updowncounter/>
      <FourBitadder/>
    </>
  );
}
// const styles = {
//   pre: {
//     margin: 0,
//     padding: 8,
//     minHeight: "100vh",
//     boxSizing: "border-box",
//     background: "#000",
//     color: "#fff",
//     textAlign: "left",
//     fontFamily: "ui-monospace, Menlo, Consolas, monospace",
//     fontSize: 13,
//     lineHeight: 1.4,
//     whiteSpace: "pre",
//     overflowX: "auto",
//   },
// };