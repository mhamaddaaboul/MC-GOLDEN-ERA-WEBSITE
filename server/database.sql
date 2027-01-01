CREATE DATABASE IF NOT EXISTS mc_golden_era_db;
USE mc_golden_era_db;

CREATE TABLE IF NOT EXISTS users (
  UserID INT NOT NULL AUTO_INCREMENT,
  Name VARCHAR(80) NOT NULL,
  Email VARCHAR(100) NOT NULL,
  UserPassword VARCHAR(100) NOT NULL,
  Role VARCHAR(10) NOT NULL DEFAULT 'member',
  PRIMARY KEY (UserID),
  UNIQUE KEY Email (Email)
);

CREATE TABLE IF NOT EXISTS creators (
  CreatorID INT NOT NULL AUTO_INCREMENT,
  Slug VARCHAR(60) NOT NULL,
  Name VARCHAR(100) NOT NULL,
  Tagline VARCHAR(180),
  Biography TEXT NOT NULL,
  ChannelURL VARCHAR(255),
  ImagePath VARCHAR(255),
  PRIMARY KEY (CreatorID),
  UNIQUE KEY Slug (Slug)
);

CREATE TABLE IF NOT EXISTS series (
  SeriesID INT NOT NULL AUTO_INCREMENT,
  CreatorID INT NOT NULL,
  Title VARCHAR(140) NOT NULL,
  Description TEXT NOT NULL,
  VideoURL VARCHAR(255),
  ThumbnailPath VARCHAR(255),
  ReleaseYear INT,
  PRIMARY KEY (SeriesID),
  UNIQUE KEY CreatorTitle (CreatorID, Title),
  CONSTRAINT series_creator_fk FOREIGN KEY (CreatorID)
    REFERENCES creators (CreatorID)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS contact_messages (
  MessageID INT NOT NULL AUTO_INCREMENT,
  UserID INT NULL,
  Name VARCHAR(80) NOT NULL,
  Email VARCHAR(100) NOT NULL,
  Subject VARCHAR(140) NOT NULL,
  Message TEXT NOT NULL,
  Status VARCHAR(20) NOT NULL DEFAULT 'new',
  PRIMARY KEY (MessageID),
  CONSTRAINT contact_user_fk FOREIGN KEY (UserID)
    REFERENCES users (UserID)
    ON DELETE SET NULL
);

INSERT INTO creators (Slug, Name, Tagline, Biography, ChannelURL, ImagePath)
VALUES
('ssundee', 'Ssundee', 'Minecraft challenges, mods, and unforgettable series.',
 'A creator known for energetic Minecraft videos, creative challenges, mod showcases, and collaborations.',
 'https://www.youtube.com/@SSundee/videos', '/images/Ssundeepf.jpg'),
('sam', 'Sam Gladiator', 'Stories and adventures from the Minecraft community.',
 'A creator featured in the MC Golden Era collection of Minecraft creators and roleplay series.',
 'https://www.youtube.com/@SamGladiator/videos', '/images/sampf.jpg'),
('aphmau', 'Aphmau', 'Characters, roleplay, and Minecraft stories.',
 'A creator known for Minecraft roleplay, characters, and storytelling series.',
 'https://www.youtube.com/@Aphmau/videos', '/images/aphpf.jpeg'),
('stampy', 'Stampy', 'A colorful world of Minecraft adventures.',
 'A creator whose Minecraft videos and worlds became memorable for many viewers.',
 'https://www.youtube.com/@stampylongnose/videos', '/images/stampypf.jpg')
ON DUPLICATE KEY UPDATE Name=VALUES(Name), Tagline=VALUES(Tagline),
Biography=VALUES(Biography), ChannelURL=VALUES(ChannelURL), ImagePath=VALUES(ImagePath);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'SkyFactory',
 'The SkyFactory series is a popular Minecraft modpack with a unique take on gameplay.',
 'https://www.youtube.com/watch?v=ddzrrKFu8Ok', '/images/skyfactory.jpg', 2017
FROM creators WHERE Slug='ssundee'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'Lucky Blocks',
 'The Lucky Blocks mod adds blocks with unique and unpredictable effects.',
 'https://www.youtube.com/watch?v=vt3baC4zEOE', '/images/luckyblocks.jpg', 2017
FROM creators WHERE Slug='ssundee'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'Yandere High School',
 'Sam begins his first day at Akademi High School and discovers a strange new world.',
 'https://www.youtube.com/watch?v=pzBt4KZrWCY', '/images/YHS.jpg', 2016
FROM creators WHERE Slug='sam'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'Tokyo Soul',
 'Sam starts a new life in Tokyo, meeting new people and facing new adventures.',
 'https://www.youtube.com/watch?v=sAvCUxCL8Xg', '/TS.jpg', 2018
FROM creators WHERE Slug='sam'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'MyStreet',
 'A Minecraft roleplay series following Aphmau and her friends through friendship, comedy, and adventure.',
 'https://www.youtube.com/watch?v=Od0TYpe_JKo', '/images/mystreet.jpg', 2015
FROM creators WHERE Slug='aphmau'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'MC Comes Alive',
 'A Minecraft series featuring village life, new characters, and fun adventures.',
 'https://www.youtube.com/watch?v=kKBcykiYvP4', '/images/mca.jpg', 2016
FROM creators WHERE Slug='aphmau'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'Stampy''s Lovely World',
 'Stampy builds, explores, and goes on adventures with his friends.',
 'https://www.youtube.com/watch?v=lWUkHA3yA90', '/images/time.jpg', 2012
FROM creators WHERE Slug='stampy'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);

INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear)
SELECT CreatorID, 'Stampy''s Adventures',
 'Fun Minecraft adventures featuring Stampy and his friends.',
 'https://www.youtube.com/watch?v=z2u6-0lBKHQ', '/images/ibs.jpg', 2014
FROM creators WHERE Slug='stampy'
ON DUPLICATE KEY UPDATE Description=VALUES(Description), VideoURL=VALUES(VideoURL);
