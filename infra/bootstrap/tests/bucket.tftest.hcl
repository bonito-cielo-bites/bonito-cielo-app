mock_provider "aws" {}

variables {
  nombre_bucket = "bucket-de-prueba-estado"
}

run "bucket_con_nombre_de_variable" {
  command = apply

  assert {
    condition     = aws_s3_bucket.estado.bucket == "bucket-de-prueba-estado"
    error_message = "El nombre del bucket debe venir de la variable nombre_bucket."
  }
}

run "bucket_con_versionado" {
  command = apply

  assert {
    condition     = aws_s3_bucket_versioning.estado.versioning_configuration[0].status == "Enabled"
    error_message = "El bucket debe tener el versionado activo (NFR1.3)."
  }
}

run "bucket_con_cifrado_en_reposo" {
  command = apply

  assert {
    condition     = one(aws_s3_bucket_server_side_encryption_configuration.estado.rule).apply_server_side_encryption_by_default[0].sse_algorithm == "AES256"
    error_message = "El bucket debe tener cifrado en reposo (NFR1.3)."
  }
}

run "bucket_sin_acceso_publico" {
  command = apply

  assert {
    condition = alltrue([
      aws_s3_bucket_public_access_block.estado.block_public_acls,
      aws_s3_bucket_public_access_block.estado.block_public_policy,
      aws_s3_bucket_public_access_block.estado.ignore_public_acls,
      aws_s3_bucket_public_access_block.estado.restrict_public_buckets,
    ])
    error_message = "El bucket debe bloquear todo acceso público (NFR1.3)."
  }
}
