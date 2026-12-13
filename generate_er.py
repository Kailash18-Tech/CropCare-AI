from pathlib import Path

svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 1000" width="1060" height="1000" style="background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <defs>
    <filter id="card-shadow" x="-5%" y="-5%" width="110%" height="112%" filterUnits="userSpaceOnUse">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.08" />
    </filter>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
    </marker>
    <marker id="circle" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6">
      <circle cx="5" cy="5" r="3" fill="#3b82f6" />
    </marker>
  </defs>

  <!-- Canvas Header -->
  <rect x="0" y="0" width="1060" height="60" fill="#0f172a" />
  <text x="25" y="38" fill="#ffffff" font-size="20" font-weight="700" letter-spacing="0.5">CropCare AI — Entity-Relationship (ER) Diagram</text>
  <text x="730" y="37" fill="#94a3b8" font-size="13" font-weight="500">Oracle DB 21c Relational Schema</text>

  <!-- Legend -->
  <rect x="25" y="75" width="450" height="34" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
  <rect x="37" y="85" width="26" height="14" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
  <text x="69" y="96" font-size="11" fill="#92400e" font-weight="600">PK: Primary Key</text>
  <rect x="175" y="85" width="26" height="14" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
  <text x="207" y="96" font-size="11" fill="#1e40af" font-weight="600">FK: Foreign Key</text>
  <circle cx="325" cy="92" r="3" fill="#3b82f6" />
  <line x1="330" y1="92" x2="360" y2="92" stroke="#475569" stroke-width="2" marker-end="url(#arrow)" />
  <text x="370" y="96" font-size="11" fill="#475569" font-weight="600">1-to-Many (1:N)</text>

  <!-- ==================== TABLE 1: DISTRICT ==================== -->
  <g transform="translate(25, 125)" filter="url(#card-shadow)">
    <rect width="285" height="165" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 277 0 Q 285 0 285 8 L 285 38 L 0 38 Z" fill="#1e293b" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">DISTRICT</text>
    <text x="215" y="25" fill="#94a3b8" font-size="11">Master</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">district_id</text>
    <text x="175" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="285" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="90" font-size="12" font-weight="500" fill="#334155">district_name</text>
    <text x="175" y="90" font-size="11" fill="#64748b">VARCHAR(50) [UQ]</text>

    <line x1="0" y1="104" x2="285" y2="104" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="122" font-size="12" font-weight="500" fill="#334155">state</text>
    <text x="175" y="122" font-size="11" fill="#64748b">VARCHAR(50)</text>
  </g>

  <!-- ==================== TABLE 2: USER ==================== -->
  <g transform="translate(25, 335)" filter="url(#card-shadow)">
    <rect width="285" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 277 0 Q 285 0 285 8 L 285 38 L 0 38 Z" fill="#1e293b" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">USER</text>
    <text x="175" y="25" fill="#94a3b8" font-size="11">Farmer / Officer</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">user_id</text>
    <text x="175" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="285" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="89" font-size="12" font-weight="500" fill="#334155">name</text>
    <text x="175" y="89" font-size="11" fill="#64748b">VARCHAR(100)</text>

    <line x1="0" y1="100" x2="285" y2="100" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="117" font-size="12" font-weight="500" fill="#334155">email</text>
    <text x="175" y="117" font-size="11" fill="#64748b">VARCHAR(150) [UQ]</text>

    <line x1="0" y1="128" x2="285" y2="128" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="145" font-size="12" font-weight="500" fill="#334155">password</text>
    <text x="175" y="145" font-size="11" fill="#64748b">VARCHAR(225)</text>

    <line x1="0" y1="156" x2="285" y2="156" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="173" font-size="12" font-weight="500" fill="#334155">mobile</text>
    <text x="175" y="173" font-size="11" fill="#64748b">VARCHAR(10)</text>

    <line x1="0" y1="184" x2="285" y2="184" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="201" font-size="12" font-weight="500" fill="#334155">role</text>
    <text x="175" y="201" font-size="11" fill="#64748b">ENUM</text>

    <line x1="0" y1="212" x2="285" y2="212" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="222" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="233" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="234" font-size="12" font-weight="600" fill="#1e40af">district_id</text>
    <text x="175" y="234" font-size="11" fill="#64748b">BIGINT</text>
  </g>

  <!-- ==================== TABLE 3: FARMER_FIELD ==================== -->
  <g transform="translate(25, 645)" filter="url(#card-shadow)">
    <rect width="285" height="235" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 277 0 Q 285 0 285 8 L 285 38 L 0 38 Z" fill="#1e293b" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">FARMER_FIELD</text>
    <text x="195" y="25" fill="#94a3b8" font-size="11">Plot Master</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">field_id</text>
    <text x="175" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="285" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="80" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="91" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="92" font-size="12" font-weight="600" fill="#1e40af">user_id</text>
    <text x="175" y="92" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="104" x2="285" y2="104" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="121" font-size="12" font-weight="500" fill="#334155">field_name</text>
    <text x="175" y="121" font-size="11" fill="#64748b">VARCHAR(150)</text>

    <line x1="0" y1="133" x2="285" y2="133" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="150" font-size="12" font-weight="500" fill="#334155">area</text>
    <text x="175" y="150" font-size="11" fill="#64748b">FLOAT</text>

    <line x1="0" y1="162" x2="285" y2="162" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="179" font-size="12" font-weight="500" fill="#334155">soil_type</text>
    <text x="175" y="179" font-size="11" fill="#64748b">VARCHAR(255)</text>

    <line x1="0" y1="191" x2="285" y2="191" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="199" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="210" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="211" font-size="12" font-weight="600" fill="#1e40af">district_id</text>
    <text x="175" y="211" font-size="11" fill="#64748b">BIGINT</text>
  </g>

  <!-- ==================== TABLE 4: DIAGNOSIS_ALERT ==================== -->
  <g transform="translate(370, 125)" filter="url(#card-shadow)">
    <rect width="295" height="230" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 287 0 Q 295 0 295 8 L 295 38 L 0 38 Z" fill="#1e293b" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">DIAGNOSIS_ALERT</text>
    <text x="200" y="25" fill="#f87171" font-size="11" font-weight="600">Surveillance</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">alert_id</text>
    <text x="180" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="295" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="80" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="91" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="92" font-size="12" font-weight="600" fill="#1e40af">district_id</text>
    <text x="180" y="92" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="104" x2="295" y2="104" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="112" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="123" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="124" font-size="12" font-weight="600" fill="#1e40af">disease_id</text>
    <text x="180" y="124" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="135" x2="295" y2="135" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="152" font-size="12" font-weight="500" fill="#334155">tot_case</text>
    <text x="180" y="152" font-size="11" fill="#64748b">NUMBER</text>

    <line x1="0" y1="165" x2="295" y2="165" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="182" font-size="12" font-weight="500" fill="#334155">spread_lvl</text>
    <text x="180" y="182" font-size="11" fill="#64748b">VARCHAR(50)</text>

    <line x1="0" y1="195" x2="295" y2="195" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="212" font-size="12" font-weight="500" fill="#334155">alert_date</text>
    <text x="180" y="212" font-size="11" fill="#64748b">DATETIME</text>
  </g>

  <!-- ==================== TABLE 5: DISEASE_IDENTIFIER ==================== -->
  <g transform="translate(370, 440)" filter="url(#card-shadow)">
    <rect width="295" height="305" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 287 0 Q 295 0 295 8 L 295 38 L 0 38 Z" fill="#0284c7" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">DISEASE_IDENTIFIER</text>
    <text x="225" y="25" fill="#e0f2fe" font-size="11" font-weight="600">AI Logs</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">image_id</text>
    <text x="180" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="295" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="80" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="91" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="92" font-size="12" font-weight="600" fill="#1e40af">user_id</text>
    <text x="180" y="92" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="104" x2="295" y2="104" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="112" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="123" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="124" font-size="12" font-weight="600" fill="#1e40af">field_id</text>
    <text x="180" y="124" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="135" x2="295" y2="135" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="143" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="154" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="155" font-size="12" font-weight="600" fill="#1e40af">disease_id</text>
    <text x="180" y="155" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="166" x2="295" y2="166" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="183" font-size="12" font-weight="500" fill="#334155">image</text>
    <text x="180" y="183" font-size="11" fill="#64748b">VARCHAR(1000)</text>

    <line x1="0" y1="195" x2="295" y2="195" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="212" font-size="12" font-weight="500" fill="#334155">confidence_score</text>
    <text x="180" y="212" font-size="11" fill="#64748b">NUMBER(3,2)</text>

    <line x1="0" y1="224" x2="295" y2="224" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="241" font-size="12" font-weight="500" fill="#334155">condition</text>
    <text x="180" y="241" font-size="11" fill="#64748b">VARCHAR(100)</text>

    <line x1="0" y1="253" x2="295" y2="253" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="270" font-size="12" font-weight="500" fill="#334155">uploaded_date</text>
    <text x="180" y="270" font-size="11" fill="#64748b">DATETIME</text>
  </g>

  <!-- ==================== TABLE 6: DISEASE ==================== -->
  <g transform="translate(720, 125)" filter="url(#card-shadow)">
    <rect width="295" height="210" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 287 0 Q 295 0 295 8 L 295 38 L 0 38 Z" fill="#1e293b" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">DISEASE</text>
    <text x="210" y="25" fill="#94a3b8" font-size="11">Catalog</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">disease_id</text>
    <text x="180" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="295" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="90" font-size="12" font-weight="500" fill="#334155">disease_name</text>
    <text x="180" y="90" font-size="11" fill="#64748b">VARCHAR(250)</text>

    <line x1="0" y1="102" x2="295" y2="102" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="120" font-size="12" font-weight="500" fill="#334155">symptoms</text>
    <text x="180" y="120" font-size="11" fill="#64748b">VARCHAR(300)</text>

    <line x1="0" y1="132" x2="295" y2="132" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="150" font-size="12" font-weight="500" fill="#334155">description</text>
    <text x="180" y="150" font-size="11" fill="#64748b">VARCHAR(3000)</text>
  </g>

  <!-- ==================== TABLE 7: REMEDY ==================== -->
  <g transform="translate(720, 440)" filter="url(#card-shadow)">
    <rect width="295" height="250" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 0 8 Q 0 0 8 0 L 287 0 Q 295 0 295 8 L 295 38 L 0 38 Z" fill="#16a34a" />
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="700">REMEDY</text>
    <text x="195" y="25" fill="#dcfce7" font-size="11" font-weight="600">Prescription</text>

    <!-- Rows -->
    <rect x="10" y="48" width="24" height="15" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    <text x="14" y="59" font-size="10" fill="#92400e" font-weight="700">PK</text>
    <text x="40" y="60" font-size="12" font-weight="600" fill="#0f172a">remedy_id</text>
    <text x="180" y="60" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="72" x2="295" y2="72" stroke="#f1f5f9" stroke-width="1" />
    <rect x="10" y="80" width="24" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1" />
    <text x="14" y="91" font-size="10" fill="#1e40af" font-weight="700">FK</text>
    <text x="40" y="92" font-size="12" font-weight="600" fill="#1e40af">disease_id</text>
    <text x="180" y="92" font-size="11" fill="#64748b">BIGINT</text>

    <line x1="0" y1="104" x2="295" y2="104" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="121" font-size="12" font-weight="500" fill="#334155">pesticide</text>
    <text x="180" y="121" font-size="11" fill="#64748b">VARCHAR(250)</text>

    <line x1="0" y1="133" x2="295" y2="133" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="150" font-size="12" font-weight="500" fill="#334155">qty</text>
    <text x="180" y="150" font-size="11" fill="#64748b">NUMBER(10,2)</text>

    <line x1="0" y1="162" x2="295" y2="162" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="179" font-size="12" font-weight="500" fill="#334155">application_time</text>
    <text x="180" y="179" font-size="11" fill="#64748b">VARCHAR(100)</text>

    <line x1="0" y1="191" x2="295" y2="191" stroke="#f1f5f9" stroke-width="1" />
    <text x="40" y="208" font-size="12" font-weight="500" fill="#334155">precaution</text>
    <text x="180" y="208" font-size="11" fill="#64748b">VARCHAR(1000)</text>
  </g>

  <!-- ==================== RELATIONSHIP CONNECTORS ==================== -->

  <!-- 1. DISTRICT (1) -> (N) USER -->
  <path d="M 165 290 L 165 335" fill="none" stroke="#2563eb" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="172" y="302" width="75" height="18" rx="4" fill="#eff6ff" stroke="#bfdbfe" />
  <text x="177" y="315" font-size="10" fill="#1e40af" font-weight="600">1:N resides</text>

  <!-- 2. USER (1) -> (N) FARMER_FIELD -->
  <path d="M 105 595 L 105 645" fill="none" stroke="#2563eb" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="112" y="610" width="65" height="18" rx="4" fill="#eff6ff" stroke="#bfdbfe" />
  <text x="117" y="623" font-size="10" fill="#1e40af" font-weight="600">1:N owns</text>

  <!-- 3. DISTRICT (1) -> (N) DIAGNOSIS_ALERT -->
  <path d="M 310 200 L 370 200" fill="none" stroke="#dc2626" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="315" y="184" width="55" height="16" rx="3" fill="#fef2f2" stroke="#fecaca" />
  <text x="320" y="196" font-size="9" fill="#b91c1c" font-weight="700">1:N alerts</text>

  <!-- 4. DISEASE (1) -> (N) DIAGNOSIS_ALERT -->
  <path d="M 720 200 L 665 200" fill="none" stroke="#dc2626" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="668" y="184" width="56" height="16" rx="3" fill="#fef2f2" stroke="#fecaca" />
  <text x="673" y="196" font-size="9" fill="#b91c1c" font-weight="700">1:N triggers</text>

  <!-- 5. USER (1) -> (N) DISEASE_IDENTIFIER -->
  <path d="M 310 480 L 370 510" fill="none" stroke="#0284c7" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="317" y="478" width="55" height="16" rx="3" fill="#f0f9ff" stroke="#bae6fd" />
  <text x="320" y="490" font-size="9" fill="#0369a1" font-weight="700">1:N uploads</text>

  <!-- 6. FARMER_FIELD (1) -> (N) DISEASE_IDENTIFIER -->
  <path d="M 310 710 L 370 640" fill="none" stroke="#0284c7" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="317" y="675" width="55" height="16" rx="3" fill="#f0f9ff" stroke="#bae6fd" />
  <text x="320" y="687" font-size="9" fill="#0369a1" font-weight="700">1:N scanned</text>

  <!-- 7. DISEASE (1) -> (N) DISEASE_IDENTIFIER -->
  <path d="M 720 270 C 690 330, 680 420, 665 510" fill="none" stroke="#0284c7" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="675" y="380" width="58" height="16" rx="3" fill="#f0f9ff" stroke="#bae6fd" />
  <text x="679" y="392" font-size="9" fill="#0369a1" font-weight="700">1:N identifies</text>

  <!-- 8. DISEASE (1) -> (N) REMEDY -->
  <path d="M 865 335 L 865 440" fill="none" stroke="#16a34a" stroke-width="2" marker-start="url(#circle)" marker-end="url(#arrow)" />
  <rect x="872" y="375" width="65" height="18" rx="4" fill="#f0fdf4" stroke="#bbf7d0" />
  <text x="877" y="388" font-size="10" fill="#15803d" font-weight="700">1:N cures</text>

</svg>
"""

with open(Path(__file__).resolve().parent / "cropcare_er_diagram.svg", "w", encoding="utf-8") as f:
    f.write(svg_content)
