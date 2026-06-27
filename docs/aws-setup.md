# AWS Infrastructure Setup Runbook

This document provides step-by-step instructions to set up AWS infrastructure for hosting the Ezethu Fokazi portfolio site at `ezethufokazi.dev`.

## Prerequisites

- AWS CLI installed: `aws --version`
- AWS account with appropriate permissions (EC2, S3, CloudFront, ACM, Route 53, IAM)
- Route 53 hosted zone already created for `ezethufokazi.dev`
- Credentials configured: `aws configure`

---

## Step 1: Create S3 Bucket

Create the S3 bucket that will store your portfolio build artifacts:

```bash
aws s3 mb s3://ezethufokazi-dev --region us-east-1
```

Block all public access (CloudFront will serve content via OAC):

```bash
aws s3api put-public-access-block \
  --bucket ezethufokazi-dev \
  --public-access-block-configuration "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

---

## Step 2: Request ACM Certificate

**IMPORTANT:** ACM certificate must be in `us-east-1` to work with CloudFront.

Request a certificate covering both the apex domain and www subdomain:

```bash
aws acm request-certificate \
  --domain-name ezethufokazi.dev \
  --subject-alternative-names www.ezethufokazi.dev \
  --validation-method DNS \
  --region us-east-1
```

**Save the returned `CertificateArn` for later.**

### Validate the Certificate

Retrieve the certificate details to see validation records:

```bash
aws acm describe-certificate \
  --certificate-arn <ARN> \
  --region us-east-1
```

Output will show `DomainValidationOptions` with CNAME records. Add these records to Route 53 to validate domain ownership. The certificate will transition to `ISSUED` status in approximately 5 minutes.

**Tip:** You can also validate the certificate in the AWS Console (ACM → Certificates → select your certificate → view validation details).

---

## Step 3: Create CloudFront Distribution

Use the AWS Console to create the distribution:

### AWS Console Steps

1. Navigate to **CloudFront** → **Create distribution**

2. **Origin Configuration:**
   - Origin domain: Select `ezethufokazi-dev.s3.amazonaws.com`
   - Origin name: (auto-populated)
   - Origin access: Select **Origin access control (OAC)**
   - Create new OAC: Choose "Recommended OAC settings"

3. **Default Cache Behavior:**
   - Viewer protocol policy: **Redirect HTTP to HTTPS**
   - Allowed HTTP methods: **GET, HEAD**
   - Cache policy: Default

4. **Distribution Settings:**
   - Default root object: `index.html`
   - Alternate domain names (CNAMEs):
     - `ezethufokazi.dev`
     - `www.ezethufokazi.dev`
   - Custom SSL certificate: Select the ACM certificate from Step 2

5. **Error Pages:**
   Add a custom error response:
   - HTTP error code: **403** (Forbidden)
   - Customize error response: **Yes**
   - Response page path: `/index.html`
   - HTTP response code: **200** (OK)

   *(This allows React SPA routing to work correctly on 404 scenarios)*

6. Click **Create distribution**

### Save Distribution Details

After creation, note the following:
- **Distribution ID** (format: `E1A2B3C4D5EFG`)
- **Distribution domain name** (format: `d1abc123.cloudfront.net`)

---

## Step 4: Attach S3 Bucket Policy for CloudFront OAC

After creating the distribution, CloudFront will display a bucket policy that must be applied. Copy this policy or use the command below, replacing placeholders:

```bash
aws s3api put-bucket-policy \
  --bucket ezethufokazi-dev \
  --policy '{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "AllowCloudFrontServicePrincipal",
    "Effect": "Allow",
    "Principal": {
      "Service": "cloudfront.amazonaws.com"
    },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::ezethufokazi-dev/*",
    "Condition": {
      "StringEquals": {
        "AWS:SourceArn": "arn:aws:cloudfront::<ACCOUNT_ID>:distribution/<DISTRIBUTION_ID>"
      }
    }
  }]
}'
```

Replace:
- `<ACCOUNT_ID>` with your AWS account ID
- `<DISTRIBUTION_ID>` with the Distribution ID from Step 3

---

## Step 5: Create Route 53 DNS Records

### Get Hosted Zone ID

```bash
aws route53 list-hosted-zones-by-name --dns-name ezethufokazi.dev
```

From the output, save the `Id` field (format: `/hostedzone/Z1A2B3C4D5EFG`). Extract just the zone ID part: `Z1A2B3C4D5EFG`.

### Create Apex Domain A Record

Point the apex domain to CloudFront:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id <ZONE_ID> \
  --change-batch '{
    "Changes": [{
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "ezethufokazi.dev",
        "Type": "A",
        "AliasTarget": {
          "HostedZoneId": "Z2FDTNDATAQYW2",
          "DNSName": "<DISTRIBUTION_DOMAIN>.cloudfront.net",
          "EvaluateTargetHealth": false
        }
      }
    }]
  }'
```

Replace:
- `<ZONE_ID>` with your hosted zone ID
- `<DISTRIBUTION_DOMAIN>` with your CloudFront distribution domain (e.g., `d1abc123.cloudfront.net`)

**Note:** `Z2FDTNDATAQYW2` is CloudFront's fixed hosted zone ID — use as-is.

### Create www Subdomain A Record

Point the www subdomain to CloudFront:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id <ZONE_ID> \
  --change-batch '{
    "Changes": [{
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "www.ezethufokazi.dev",
        "Type": "A",
        "AliasTarget": {
          "HostedZoneId": "Z2FDTNDATAQYW2",
          "DNSName": "<DISTRIBUTION_DOMAIN>.cloudfront.net",
          "EvaluateTargetHealth": false
        }
      }
    }]
  }'
```

Replace placeholders as above.

---

## Step 6: Upload CV PDF to S3

Upload your CV to the root of the S3 bucket for download from your portfolio:

```bash
aws s3 cp "C:\Users\ezeth\Downloads\EzethuFokazi_CV.pdf" \
  s3://ezethufokazi-dev/EzethuFokazi_CV.pdf
```

Verify upload:

```bash
aws s3 ls s3://ezethufokazi-dev/
```

---

## Step 7: Perform Manual Test Deploy

Build your React application and sync to S3, then invalidate CloudFront cache:

```bash
npm run build
aws s3 sync dist/ s3://ezethufokazi-dev --delete
aws cloudfront create-invalidation --distribution-id <DISTRIBUTION_ID> --paths "/*"
```

Replace `<DISTRIBUTION_ID>` with your CloudFront distribution ID.

### Verify

Open your browser and navigate to `https://ezethufokazi.dev`. Confirm:
- Site loads with HTTPS
- Content displays correctly
- Navigation works (client-side routing functioning)

---

## Step 8: Create IAM User for CI/CD Deployments

For GitHub Actions (or other CI/CD) to deploy without root credentials, create a dedicated IAM user:

```bash
aws iam create-user --user-name github-actions-deploy
```

### Create Access Keys

```bash
aws iam create-access-key --user-name github-actions-deploy
```

Save the `AccessKeyId` and `SecretAccessKey` securely (add to GitHub repository secrets).

### Attach Least-Privilege Policy

Create an inline policy for S3 uploads and CloudFront invalidation:

```bash
aws iam put-user-policy \
  --user-name github-actions-deploy \
  --policy-name deploy-policy \
  --policy-document '{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "S3DeployBucket",
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::ezethufokazi-dev",
        "arn:aws:s3:::ezethufokazi-dev/*"
      ]
    },
    {
      "Sid": "CloudFrontInvalidation",
      "Effect": "Allow",
      "Action": [
        "cloudfront:CreateInvalidation"
      ],
      "Resource": "arn:aws:cloudfront::<ACCOUNT_ID>:distribution/<DISTRIBUTION_ID>"
    }
  ]
}'
```

Replace:
- `<ACCOUNT_ID>` with your AWS account ID
- `<DISTRIBUTION_ID>` with your CloudFront distribution ID

---

## Record Your Values Here

Store the following values for reference and CI/CD configuration:

```
S3 Bucket Name:                 ezethufokazi-dev
AWS Region:                     us-east-1
CloudFront Distribution ID:     [YOUR_DISTRIBUTION_ID]
CloudFront Domain:              [YOUR_DISTRIBUTION_DOMAIN.cloudfront.net]
ACM Certificate ARN:            [YOUR_CERTIFICATE_ARN]
Route 53 Hosted Zone ID:        [YOUR_ZONE_ID]
Domain Names:                   ezethufokazi.dev, www.ezethufokazi.dev
IAM User:                       github-actions-deploy
```

---

## Troubleshooting

### Certificate Stuck in Pending Validation
- Ensure DNS CNAME records were added to Route 53
- Wait up to 15 minutes for validation to complete
- Check certificate status: `aws acm describe-certificate --certificate-arn <ARN> --region us-east-1`

### CloudFront Not Serving Latest Content
- Invalidate the cache: `aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"`
- Wait ~2 minutes for invalidation to complete

### 403 Errors on Direct S3 Access
- This is expected — OAC restricts direct bucket access
- Content must be accessed via CloudFront domain

### React Routes Returning 404
- Verify custom error response is configured (403 → /index.html, status 200)
- Invalidate CloudFront cache

### DNS Not Resolving
- Verify Route 53 alias records are created correctly
- Allow up to 5 minutes for DNS propagation
- Test with: `nslookup ezethufokazi.dev`

---

## References

- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [CloudFront Origin Access Control](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
- [ACM Certificate Management](https://docs.aws.amazon.com/acm/)
- [Route 53 Alias Records](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)
