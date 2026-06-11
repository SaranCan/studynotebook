-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: studynotebook
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `announcements`
--

DROP TABLE IF EXISTS `announcements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `announcements` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `CourseId` int NOT NULL,
  `Title` varchar(200) NOT NULL,
  `Body` text,
  `Pinned` tinyint(1) DEFAULT '0',
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `CourseId` (`CourseId`),
  CONSTRAINT `announcements_ibfk_1` FOREIGN KEY (`CourseId`) REFERENCES `courses` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `announcements`
--

LOCK TABLES `announcements` WRITE;
/*!40000 ALTER TABLE `announcements` DISABLE KEYS */;
INSERT INTO `announcements` VALUES (2,4,'Final Exam of seng216','Seng 216 final exam is on 12th june',0,'2026-05-19 14:10:09'),(3,8,'Final Exam of seng 218','Final exam on 9th june',0,'2026-05-19 14:37:35');
/*!40000 ALTER TABLE `announcements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assignments`
--

DROP TABLE IF EXISTS `assignments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assignments` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `CourseId` int NOT NULL,
  `Title` varchar(200) NOT NULL,
  `Description` text,
  `DueDate` date DEFAULT NULL,
  `Status` varchar(20) DEFAULT 'Todo',
  `Grade` decimal(5,2) DEFAULT NULL,
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `CourseId` (`CourseId`),
  CONSTRAINT `assignments_ibfk_1` FOREIGN KEY (`CourseId`) REFERENCES `courses` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assignments`
--

LOCK TABLES `assignments` WRITE;
/*!40000 ALTER TABLE `assignments` DISABLE KEYS */;
INSERT INTO `assignments` VALUES (2,4,'Seng216 Term Project','term project','2026-05-24','Doing',NULL,'2026-05-19 14:07:20'),(3,6,'Math Homework',NULL,'2026-05-24','Todo',NULL,'2026-05-19 14:15:47'),(4,5,'Term Project','term project','2026-05-17','Done',80.00,'2026-05-19 14:16:15');
/*!40000 ALTER TABLE `assignments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `courses`
--

DROP TABLE IF EXISTS `courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `courses` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `UserId` int NOT NULL,
  `Code` varchar(20) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `Instructor` varchar(100) DEFAULT NULL,
  `Credits` int DEFAULT NULL,
  `Semester` varchar(30) DEFAULT NULL,
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `UserId` (`UserId`),
  CONSTRAINT `courses_ibfk_1` FOREIGN KEY (`UserId`) REFERENCES `users` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `courses`
--

LOCK TABLES `courses` WRITE;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` VALUES (1,1,'SENG216','Web Programming','Dr. Fırat',3,'2026 Spring','2026-05-18 22:48:37'),(3,1,'CMPE232','Database Systems','Dr. Abc',3,'2026 Spring','2026-05-19 09:51:04'),(4,3,'SENG216','Web Design','Fırat Akba',3,'2026 Spring','2026-05-19 14:05:25'),(5,3,'CMPE232','Database Systems','Tansel Dökeroğlu',3,'2026 Spring','2026-05-19 14:11:55'),(6,3,'MATH250','Discrete Math','Anıl Özdemir',3,'2026 Spring','2026-05-19 14:12:53'),(7,3,'SENG212','Software Requirements Engineering','Elif Kurtaran Özbudak',3,'2026 Spring','2026-05-19 14:13:38'),(8,3,'SENG218','Object Oriented Design','Özlem Albayrak',3,'2026 Spring','2026-05-19 14:14:16'),(9,3,'HIST102','History of Turkish Republic','Fahri Dikkaya',2,'2026 Spring','2026-05-19 14:14:57'),(11,4,'seng216','fsdf','dsfsdf',4,'dfsd','2026-05-20 09:32:02');
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resources`
--

DROP TABLE IF EXISTS `resources`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resources` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `CourseId` int NOT NULL,
  `Title` varchar(200) NOT NULL,
  `Type` varchar(30) DEFAULT NULL,
  `Url` varchar(500) DEFAULT NULL,
  `Notes` text,
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `CourseId` (`CourseId`),
  CONSTRAINT `resources_ibfk_1` FOREIGN KEY (`CourseId`) REFERENCES `courses` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resources`
--

LOCK TABLES `resources` WRITE;
/*!40000 ALTER TABLE `resources` DISABLE KEYS */;
INSERT INTO `resources` VALUES (2,4,'W3Shools','Link','https://www.w3schools.com/','Everything covered in this lecture can be studied from w3schools website','2026-05-19 14:09:05'),(3,9,'Lms','Link','https://lms.tedu.edu.tr/','Lecture videos are on the lms','2026-05-19 14:33:18'),(4,8,'BookPdfLink','Book','file:///C:/Users/saran/Downloads/Buku-Learning-UML-2.0.pdf','Book','2026-05-19 14:35:02'),(5,6,'W1 notes','PDF','file:///C:/Users/saran/Downloads/Week1%20Notes.pdf',NULL,'2026-05-19 14:36:11');
/*!40000 ALTER TABLE `resources` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schedules`
--

DROP TABLE IF EXISTS `schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schedules` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `CourseId` int NOT NULL,
  `DayOfWeek` varchar(10) NOT NULL,
  `StartTime` time NOT NULL,
  `EndTime` time NOT NULL,
  `Room` varchar(50) DEFAULT NULL,
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `CourseId` (`CourseId`),
  CONSTRAINT `schedules_ibfk_1` FOREIGN KEY (`CourseId`) REFERENCES `courses` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schedules`
--

LOCK TABLES `schedules` WRITE;
/*!40000 ALTER TABLE `schedules` DISABLE KEYS */;
INSERT INTO `schedules` VALUES (2,5,'Monday','09:00:00','11:00:00','D030','2026-05-19 14:17:22'),(3,6,'Monday','13:00:00','14:00:00','D228','2026-05-19 14:17:47'),(4,4,'Tuesday','12:00:00','14:00:00','D026','2026-05-19 14:18:35'),(5,7,'Tuesday','14:00:00','16:00:00','D026','2026-05-19 14:18:56'),(6,6,'Wednesday','09:00:00','11:00:00','D228','2026-05-19 14:19:14'),(8,7,'Wednesday','11:00:00','12:00:00','D232','2026-05-19 14:20:25'),(9,4,'Wednesday','14:00:00','15:00:00','K184','2026-05-19 14:20:48'),(10,8,'Wednesday','16:00:00','18:00:00','D028','2026-05-19 14:21:11'),(11,5,'Thursday','12:00:00','13:00:00','D028','2026-05-19 14:23:32'),(12,8,'Thursday','13:00:00','14:00:00','D028','2026-05-19 14:31:00'),(13,9,'Friday','10:00:00','12:00:00','ONLINE','2026-05-19 14:31:21');
/*!40000 ALTER TABLE `schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Username` varchar(50) NOT NULL,
  `Email` varchar(100) NOT NULL,
  `PasswordHash` varchar(255) NOT NULL,
  `CreatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `Username` (`Username`),
  UNIQUE KEY `Email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'saran','saran@test.com','$2a$11$ENIqXDrN0INchnLtyLqj/.E9t96rbGdXVLmzYBqIAouNEf6w9SlT.','2026-05-18 21:47:48'),(2,'test1','test1@gmail.com','$2a$11$Sjta7nTYTa0KYf1/L3E/4umY8WSJrXUZc/xSas2DV7fBCggpCnvTS','2026-05-19 09:41:57'),(3,'Saran Can','sarancan2013@gmail.com','$2a$11$hCXIe91mC9ipayOWruCgJewQxj8rqmve49FTvcyyEK2p2Sel5rSVm','2026-05-19 14:04:28'),(4,'test2','test@gmail.com','$2a$11$uajyXGb1LFsL1/hehBLkUeMQ4cxSLbss8DkGwQJNohdBJoiNGgeH6','2026-05-20 09:24:42');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-21 23:52:01
