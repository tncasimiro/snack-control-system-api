IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'SistemasLanches')
BEGIN
    CREATE DATABASE SistemasLanches;
END
GO

USE SistemasLanches;
GO

IF NOT EXISTS (SELECT * FROM sys.schemas WHERE name = 'dbo')
BEGIN
    EXEC('CREATE SCHEMA dbo');
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Alunos' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.Alunos (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(200) NOT NULL,
    RA NVARCHAR(50) NOT NULL,
    Imagem VARBINARY(MAX) NULL,
    Imagem64 NVARCHAR(MAX) NULL,
    DataCriacao DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    DataAtualizacao DATETIME2 NULL
);
CREATE INDEX IX_Alunos_RA ON dbo.Alunos(RA);
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Lanches' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.Lanches (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    DataLiberacao DATE NOT NULL,
    AlunoId INT NOT NULL,
    Entregue BIT NOT NULL DEFAULT 0,
    DataCriacao DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    DataAtualizacao DATETIME2 NULL,
    CONSTRAINT FK_Lanches_Alunos FOREIGN KEY (AlunoId) REFERENCES dbo.Alunos(Id) ON DELETE CASCADE
);
CREATE INDEX IX_Lanches_DataLiberacao ON dbo.Lanches(DataLiberacao);
CREATE INDEX IX_Lanches_AlunoId ON dbo.Lanches(AlunoId);
ALTER TABLE dbo.Lanches
ADD CONSTRAINT UQ_Lanches_Aluno_Data UNIQUE (AlunoId, DataLiberacao);
END
GO
