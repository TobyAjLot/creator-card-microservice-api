CreatCardRequest {
  path /creator-cards
  method POST

  body {
    title string<trim|minLength:3|maxLength:100>
    description? string<trim|maxLength:500>
    slug? string<trim|minLength:5|maxLength:50>
    creator_reference string<length:20>
    links[]? {
      title string<trim|minLength:1|maxLength:100>
      url string<trim|maxLength:200>
    }
    service_rates? {
      currency string(NGN|USD|GBP|GHS)
      rates[] {
        name string<trim|minLength:3|maxLength:100>
        description string<trim|maxLength:250>
        amount number<min:1>
      }
    }
    status string(draft|published)
    access_type? string(public|private)
    access_code? string<length:6>
  }

  response.ok {
    http.code 200
    status successful
    message "Creator Card Created Successfully."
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
      deleted? number
    }
  }

  response.error {
    http.code 400
    status error
    message "Provided data parameters are invalid or malformed."
    code "SPCL_VALIDATION"
  }

  response.error {
    http.code 400
    status error
    message "slug is already taken."
    code "SL02"
  }

  response.error {
    http.code 400
    status error
    message "access_code is required when access_type is private."
    code "AC01"
  }

  response.error {
    http.code 400
    status error
    message "access_code can only be set on private cards."
    code "AC05"
  }
}