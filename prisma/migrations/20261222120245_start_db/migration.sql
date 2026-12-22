-- CreateTable
CREATE TABLE "Meeting" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "talk" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Task" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "description" TEXT NOT NULL,
    "meeting_id" INTEGER NOT NULL,
    CONSTRAINT "Task_meeting_id_fkey" FOREIGN KEY ("meeting_id") REFERENCES "Meeting" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
