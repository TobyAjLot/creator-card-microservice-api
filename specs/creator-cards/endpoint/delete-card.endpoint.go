DeleteCardRequest {
  path /creator-cards/:slug
  method DELETE

  params {
    slug string<trim|minLength:5|maxLength:50>
  }

  body {
    creator_reference string<length:20>
  }

  response.ok {
    http.code 200
    status successful
    message "Creator Card Deleted Successfully."
    data {
      id string<length:26>
      slug string
      creator_reference string
      title string
      description? string
      status string
      access_type string
      access_code? string
      links[]? {
        title string
        url string
      }
      service_rates? {
        currency string
        rates[] {
          name string
          description string
          amount number
        }
      }
      created number
      updated number
      deleted number
    }
  }

  response.error {
    http.code 404
    status error
    message "Creator card not found."
    code "NF01"
  }

  response.error {
    http.code 400 
    status error
    message "Provided creator_reference does not match ownership credentials."
    code "INVLDDATA" // Standard domain rejection for bad credentials / parameter data mismatches
  }

  response.error {
    http.code 400
    status error
    message "slug can only contain letters, numbers, hyphens and underscores."
    code "SPCL_VALIDATION"
  }
}