const CODE = `
=============================
       AWS RDS PRACTICAL
=============================

sudo apt update
sudo apt install mysql-client -y

wget https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem

ls -l global-bundle.pem
//from the rds code not this one
mysql -h <RDS-ENDPOINT> -P 3306 -u admin -p --ssl-ca=global-bundle.pem --ssl-mode=VERIFY_IDENTITY

CREATE DATABASE anishdb;

USE anishdb;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    course VARCHAR(50)
);

INSERT INTO students (name, email, course)
VALUES
('Anish', 'anish@gmail.com', 'Cloud Computing'),
('Sujal', 'sujal@gmail.com', 'AWS'),
('Amit', 'amit@gmail.com', 'DevOps');

SELECT * FROM students;

SHOW DATABASES;

SHOW TABLES;

DESCRIBE students;

SHOW STATUS LIKE 'Ssl_cipher';


=============================
       AWS INSPECTOR
=============================

import json
import os
import paramiko

def lambda_handler(event, context):
    print("Hello world")
    os.system("ssh -h")


=============================
       PYTHON 3.11
=============================


=============================
    LAMBDA SRC TO DST BKT
=============================

import boto3
import urllib.parse
from datetime import datetime, timezone

s3 = boto3.client('s3')

DEST_BUCKET = 'anish2503-dest'

def lambda_handler(event, context):

    for record in event['Records']:

        source_bucket = record['s3']['bucket']['name']

        source_key = urllib.parse.unquote_plus(
            record['s3']['object']['key']
        )

        timestamp = datetime.now(timezone.utc).strftime(
            '%Y%m%d-%H%M%S'
        )

        filename = source_key.split('/')[-1]

        destination_key = f"{timestamp}-{filename}"

        s3.copy_object(
            Bucket=DEST_BUCKET,
            CopySource={
                'Bucket': source_bucket,
                'Key': source_key
            },
            Key=destination_key
        )

        print(f"File copied successfully: {destination_key}")

    return {
        'statusCode': 200,
        'body': 'File copied successfully'
    }
`;

export default function App() {
  return (
    <>
      <style>{`html, body { margin: 0; background: #000; } #root { max-width: none; margin: 0; padding: 0; text-align: left; }`}</style>
      <pre style={styles.pre}>{CODE}</pre>
    </>
  );
}

const styles = {
  pre: {
    margin: 0,
    padding: 8,
    minHeight: "100vh",
    boxSizing: "border-box",
    background: "#000",
    color: "#fff",
    textAlign: "left",
    fontFamily: "ui-monospace, Menlo, Consolas, monospace",
    fontSize: 13,
    lineHeight: 1.4,
    whiteSpace: "pre",
    overflowX: "auto",
  },
};