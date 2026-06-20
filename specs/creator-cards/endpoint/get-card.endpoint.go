GetCardRequest {
  path /creator-cards/:slug
  method GET

  params {
    slug string<trim|minLength:5|maxLength:50>
  }

  query {
    access_code? string<trim|length:6>
  }

  response.ok {
    http.code 200
    status successful
    message "Creator Card Retrieved Successfully."
    data {
      id string<length:26>
      slug string
      creator_reference string
      title string
      description? string
      status string
      access_type string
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
    }
  }

  response.error {
    http.code 404
    status error
    message "Creator card not found."
    code "NF01"
  }

  response.error {
    http.code 404
    status error
    message "Card exists but is a draft."
    code "NF02"
  }

  response.error {
    http.code 403
    status error
    message "This card is private. An access code is required."
    code "AC03"
  }

  response.error {
    http.code 403
    status error
    message "Invalid access code."
    code "AC04"
  }

  response.error {
    http.code 400
    status error
    message "slug can only contain letters, numbers, hyphens and underscores."
    code "SPCL_VALIDATION" // Standard system validation gate code fallback
  }
}