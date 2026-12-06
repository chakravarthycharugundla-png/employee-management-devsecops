
terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "ap-south-2"
}

resource "aws_security_group" "employee_sg" {
  name        = "employee-management-sg"
  description = "Security group for employee management application"

  # Public HTTP access for the web application
  ingress {
    description = "Allow public HTTP traffic"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # SSH access restricted to administrator IP
  ingress {
    description = "Allow SSH only from administrator IP"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["15.206.186.184/32"]
  }

  # Restrict outbound traffic to HTTPS
  egress {
    description = "Allow outbound HTTPS traffic"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "employee-management-sg"
    Environment = "DevSecOps"
    ManagedBy   = "Terraform"
  }
}
