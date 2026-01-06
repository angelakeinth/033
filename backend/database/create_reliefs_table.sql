-- Create reliefs table if it doesn't exist
CREATE TABLE IF NOT EXISTS reliefs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  case_id INT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_reliefs_case_id ON reliefs(case_id);

