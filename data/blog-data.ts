// Blog data structure with topics

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  topic: string;
}

export interface BlogTopic {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export const blogTopics: BlogTopic[] = [
  {
    slug: 'security',
    name: 'Security',
    description: 'Application security, best practices, and security patterns',
    icon: '🔒',
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'application-security-essentials',
    title: 'Application Security Essentials',
    date: '2026-07-12',
    author: 'Vaibhav Mittal',
    topic: 'security',
    excerpt: 'Protect your applications from common security vulnerabilities and learn essential security practices for modern web applications.',
    content: `
      <h2>Introduction</h2>
      <p>In today's interconnected digital landscape, application security is not just important—it's essential. As developers, we have a responsibility to protect user data and ensure our applications are resilient against attacks. This guide covers the fundamental security practices every developer should implement.</p>

      <h2>Input Validation and Sanitization</h2>
      <p>The golden rule of security: <strong>never trust user input</strong>. Every piece of data that enters your application should be validated and sanitized before processing.</p>

      <p><strong>Key practices:</strong></p>
      <ul>
        <li>Validate all inputs on both client and server side</li>
        <li>Use parameterized queries or prepared statements to prevent SQL injection</li>
        <li>Sanitize HTML inputs to prevent Cross-Site Scripting (XSS) attacks</li>
        <li>Implement whitelist validation whenever possible instead of blacklisting</li>
        <li>Validate file uploads for type, size, and content</li>
      </ul>

      <h2>Authentication & Authorization</h2>
      <p>Properly implementing authentication (who you are) and authorization (what you can do) is critical for securing your application.</p>

      <p><strong>Best practices:</strong></p>
      <ul>
        <li>Use industry-standard protocols like OAuth 2.0 or OpenID Connect</li>
        <li>Implement JSON Web Tokens (JWT) for stateless authentication</li>
        <li>Store passwords using strong, adaptive hashing algorithms (bcrypt, Argon2)</li>
        <li>Implement Multi-Factor Authentication (MFA) for sensitive operations</li>
        <li>Use role-based access control (RBAC) or attribute-based access control (ABAC)</li>
        <li>Implement session timeout and automatic logout for inactive users</li>
      </ul>

      <h2>Data Encryption</h2>
      <p>Protecting data both in transit and at rest is fundamental to application security.</p>

      <p><strong>Encryption strategies:</strong></p>
      <ul>
        <li><strong>In Transit:</strong> Use TLS 1.3 for all network communication. Enforce HTTPS and implement HSTS (HTTP Strict Transport Security)</li>
        <li><strong>At Rest:</strong> Encrypt sensitive data using AES-256 or equivalent. Store encryption keys securely using key management services</li>
        <li>Never store sensitive data like credit cards or passwords in plain text</li>
        <li>Use authenticated encryption modes (like AES-GCM) to prevent tampering</li>
      </ul>

      <h2>Security Headers</h2>
      <p>HTTP security headers add an extra layer of protection against common web vulnerabilities.</p>

      <p><strong>Essential headers to implement:</strong></p>
      <ul>
        <li><strong>Content-Security-Policy (CSP):</strong> Prevents XSS attacks by controlling which resources can be loaded</li>
        <li><strong>X-Frame-Options:</strong> Protects against clickjacking attacks</li>
        <li><strong>X-Content-Type-Options:</strong> Prevents MIME type sniffing</li>
        <li><strong>Strict-Transport-Security (HSTS):</strong> Enforces HTTPS connections</li>
        <li><strong>Referrer-Policy:</strong> Controls how much referrer information is shared</li>
        <li><strong>Permissions-Policy:</strong> Controls browser features and APIs</li>
      </ul>

      <h2>Common Vulnerabilities to Avoid</h2>
      <p>Understanding the OWASP Top 10 vulnerabilities helps you build more secure applications:</p>

      <ul>
        <li><strong>SQL Injection:</strong> Always use parameterized queries</li>
        <li><strong>Cross-Site Scripting (XSS):</strong> Sanitize and escape user input</li>
        <li><strong>Cross-Site Request Forgery (CSRF):</strong> Use CSRF tokens for state-changing operations</li>
        <li><strong>Insecure Deserialization:</strong> Validate and sanitize serialized data</li>
        <li><strong>Broken Authentication:</strong> Implement secure session management and MFA</li>
        <li><strong>Security Misconfiguration:</strong> Regularly audit and harden your infrastructure</li>
        <li><strong>Sensitive Data Exposure:</strong> Encrypt sensitive data and minimize data collection</li>
      </ul>

      <h2>Secure Development Practices</h2>
      <p>Security should be integrated into every phase of development:</p>

      <ul>
        <li>Conduct regular security code reviews and penetration testing</li>
        <li>Keep all dependencies up to date and monitor for vulnerabilities</li>
        <li>Implement comprehensive logging and monitoring for security events</li>
        <li>Use security linters and static analysis tools in your CI/CD pipeline</li>
        <li>Follow the principle of least privilege for all system components</li>
        <li>Implement rate limiting and throttling to prevent abuse</li>
        <li>Have an incident response plan in place</li>
      </ul>

      <h2>API Security</h2>
      <p>Modern applications rely heavily on APIs, making API security crucial:</p>

      <ul>
        <li>Implement proper authentication and authorization for all endpoints</li>
        <li>Use API keys or OAuth tokens, never basic authentication</li>
        <li>Validate and sanitize all API inputs</li>
        <li>Implement rate limiting to prevent abuse</li>
        <li>Use HTTPS for all API communications</li>
        <li>Version your APIs and deprecate old versions securely</li>
        <li>Log API access and monitor for suspicious patterns</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Security is not a one-time implementation but an ongoing process. By following these essential practices and staying informed about emerging threats, you can significantly reduce your application's attack surface. Remember: security is everyone's responsibility, not just the security team's.</p>

      <p>Start implementing these practices today, conduct regular security audits, and always keep learning about new security challenges and solutions. Your users' trust depends on it.</p>
    `,
  },
];

// Helper functions
export function getBlogsByTopic(topicSlug: string): BlogPost[] {
  return blogPosts.filter((post) => post.topic === topicSlug);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllTopics(): BlogTopic[] {
  return blogTopics;
}

export function getTopicBySlug(slug: string): BlogTopic | undefined {
  return blogTopics.find((topic) => topic.slug === slug);
}
