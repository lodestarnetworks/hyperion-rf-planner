// CRC-COVLIB ITU-R P.1812-6. See tools/p1812 for source, assumptions and validation.
// LICENSE.txt
// With the exception of parts specified in LICENSE-3RD-PARTY.txt, this software
// is provided under the MIT license.
//
//     MIT License
//
//     Copyright (c) 2024 His Majesty the King in Right of Canada, as represented
//     by the Minister of Industry
//
//     Permission is hereby granted, free of charge, to any person obtaining a
//     copy of this software and associated documentation files (the “Software”),
//     to deal in the Software without restriction, including without limitation
//     the rights to use, copy, modify, merge, publish, distribute, sublicense,
//     and/or sell copies of the Software, and to permit persons to whom the
//     Software is furnished to do so, subject to the following conditions:
//
//     The above copyright notice and this permission notice shall be included in
//     all copies or substantial portions of the Software.
//
//     THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
//     IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
//     FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
//     AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
//     LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
//     FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
//     DEALINGS IN THE SOFTWARE.
//
// Apache-LLVM.txt
// Apache License
//                            Version 2.0, January 2004
//                         http://www.apache.org/licenses/
//
//    TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION
//
//    1. Definitions.
//
//       "License" shall mean the terms and conditions for use, reproduction,
//       and distribution as defined by Sections 1 through 9 of this document.
//
//       "Licensor" shall mean the copyright owner or entity authorized by
//       the copyright owner that is granting the License.
//
//       "Legal Entity" shall mean the union of the acting entity and all
//       other entities that control, are controlled by, or are under common
//       control with that entity. For the purposes of this definition,
//       "control" means (i) the power, direct or indirect, to cause the
//       direction or management of such entity, whether by contract or
//       otherwise, or (ii) ownership of fifty percent (50%) or more of the
//       outstanding shares, or (iii) beneficial ownership of such entity.
//
//       "You" (or "Your") shall mean an individual or Legal Entity
//       exercising permissions granted by this License.
//
//       "Source" form shall mean the preferred form for making modifications,
//       including but not limited to software source code, documentation
//       source, and configuration files.
//
//       "Object" form shall mean any form resulting from mechanical
//       transformation or translation of a Source form, including but
//       not limited to compiled object code, generated documentation,
//       and conversions to other media types.
//
//       "Work" shall mean the work of authorship, whether in Source or
//       Object form, made available under the License, as indicated by a
//       copyright notice that is included in or attached to the work
//       (an example is provided in the Appendix below).
//
//       "Derivative Works" shall mean any work, whether in Source or Object
//       form, that is based on (or derived from) the Work and for which the
//       editorial revisions, annotations, elaborations, or other modifications
//       represent, as a whole, an original work of authorship. For the purposes
//       of this License, Derivative Works shall not include works that remain
//       separable from, or merely link (or bind by name) to the interfaces of,
//       the Work and Derivative Works thereof.
//
//       "Contribution" shall mean any work of authorship, including
//       the original version of the Work and any modifications or additions
//       to that Work or Derivative Works thereof, that is intentionally
//       submitted to Licensor for inclusion in the Work by the copyright owner
//       or by an individual or Legal Entity authorized to submit on behalf of
//       the copyright owner. For the purposes of this definition, "submitted"
//       means any form of electronic, verbal, or written communication sent
//       to the Licensor or its representatives, including but not limited to
//       communication on electronic mailing lists, source code control systems,
//       and issue tracking systems that are managed by, or on behalf of, the
//       Licensor for the purpose of discussing and improving the Work, but
//       excluding communication that is conspicuously marked or otherwise
//       designated in writing by the copyright owner as "Not a Contribution."
//
//       "Contributor" shall mean Licensor and any individual or Legal Entity
//       on behalf of whom a Contribution has been received by Licensor and
//       subsequently incorporated within the Work.
//
//    2. Grant of Copyright License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       copyright license to reproduce, prepare Derivative Works of,
//       publicly display, publicly perform, sublicense, and distribute the
//       Work and such Derivative Works in Source or Object form.
//
//    3. Grant of Patent License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       (except as stated in this section) patent license to make, have made,
//       use, offer to sell, sell, import, and otherwise transfer the Work,
//       where such license applies only to those patent claims licensable
//       by such Contributor that are necessarily infringed by their
//       Contribution(s) alone or by combination of their Contribution(s)
//       with the Work to which such Contribution(s) was submitted. If You
//       institute patent litigation against any entity (including a
//       cross-claim or counterclaim in a lawsuit) alleging that the Work
//       or a Contribution incorporated within the Work constitutes direct
//       or contributory patent infringement, then any patent licenses
//       granted to You under this License for that Work shall terminate
//       as of the date such litigation is filed.
//
//    4. Redistribution. You may reproduce and distribute copies of the
//       Work or Derivative Works thereof in any medium, with or without
//       modifications, and in Source or Object form, provided that You
//       meet the following conditions:
//
//       (a) You must give any other recipients of the Work or
//           Derivative Works a copy of this License; and
//
//       (b) You must cause any modified files to carry prominent notices
//           stating that You changed the files; and
//
//       (c) You must retain, in the Source form of any Derivative Works
//           that You distribute, all copyright, patent, trademark, and
//           attribution notices from the Source form of the Work,
//           excluding those notices that do not pertain to any part of
//           the Derivative Works; and
//
//       (d) If the Work includes a "NOTICE" text file as part of its
//           distribution, then any Derivative Works that You distribute must
//           include a readable copy of the attribution notices contained
//           within such NOTICE file, excluding those notices that do not
//           pertain to any part of the Derivative Works, in at least one
//           of the following places: within a NOTICE text file distributed
//           as part of the Derivative Works; within the Source form or
//           documentation, if provided along with the Derivative Works; or,
//           within a display generated by the Derivative Works, if and
//           wherever such third-party notices normally appear. The contents
//           of the NOTICE file are for informational purposes only and
//           do not modify the License. You may add Your own attribution
//           notices within Derivative Works that You distribute, alongside
//           or as an addendum to the NOTICE text from the Work, provided
//           that such additional attribution notices cannot be construed
//           as modifying the License.
//
//       You may add Your own copyright statement to Your modifications and
//       may provide additional or different license terms and conditions
//       for use, reproduction, or distribution of Your modifications, or
//       for any such Derivative Works as a whole, provided Your use,
//       reproduction, and distribution of the Work otherwise complies with
//       the conditions stated in this License.
//
//    5. Submission of Contributions. Unless You explicitly state otherwise,
//       any Contribution intentionally submitted for inclusion in the Work
//       by You to the Licensor shall be under the terms and conditions of
//       this License, without any additional terms or conditions.
//       Notwithstanding the above, nothing herein shall supersede or modify
//       the terms of any separate license agreement you may have executed
//       with Licensor regarding such Contributions.
//
//    6. Trademarks. This License does not grant permission to use the trade
//       names, trademarks, service marks, or product names of the Licensor,
//       except as required for reasonable and customary use in describing the
//       origin of the Work and reproducing the content of the NOTICE file.
//
//    7. Disclaimer of Warranty. Unless required by applicable law or
//       agreed to in writing, Licensor provides the Work (and each
//       Contributor provides its Contributions) on an "AS IS" BASIS,
//       WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
//       implied, including, without limitation, any warranties or conditions
//       of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
//       PARTICULAR PURPOSE. You are solely responsible for determining the
//       appropriateness of using or redistributing the Work and assume any
//       risks associated with Your exercise of permissions under this License.
//
//    8. Limitation of Liability. In no event and under no legal theory,
//       whether in tort (including negligence), contract, or otherwise,
//       unless required by applicable law (such as deliberate and grossly
//       negligent acts) or agreed to in writing, shall any Contributor be
//       liable to You for damages, including any direct, indirect, special,
//       incidental, or consequential damages of any character arising as a
//       result of this License or out of the use or inability to use the
//       Work (including but not limited to damages for loss of goodwill,
//       work stoppage, computer failure or malfunction, or any and all
//       other commercial damages or losses), even if such Contributor
//       has been advised of the possibility of such damages.
//
//    9. Accepting Warranty or Additional Liability. While redistributing
//       the Work or Derivative Works thereof, You may choose to offer,
//       and charge a fee for, acceptance of support, warranty, indemnity,
//       or other liability obligations and/or rights consistent with this
//       License. However, in accepting such obligations, You may act only
//       on Your own behalf and on Your sole responsibility, not on behalf
//       of any other Contributor, and only if You agree to indemnify,
//       defend, and hold each Contributor harmless for any liability
//       incurred by, or claims asserted against, such Contributor by reason
//       of your accepting any such warranty or additional liability.
//
//    END OF TERMS AND CONDITIONS
//
//    APPENDIX: How to apply the Apache License to your work.
//
//       To apply the Apache License to your work, attach the following
//       boilerplate notice, with the fields enclosed by brackets "[]"
//       replaced with your own identifying information. (Don't include
//       the brackets!)  The text should be enclosed in the appropriate
//       comment syntax for the file format. We also recommend that a
//       file or class name and description of purpose be included on the
//       same "printed page" as the copyright notice for easier
//       identification within third-party archives.
//
//    Copyright [yyyy] [name of copyright owner]
//
//    Licensed under the Apache License, Version 2.0 (the "License");
//    you may not use this file except in compliance with the License.
//    You may obtain a copy of the License at
//
//        http://www.apache.org/licenses/LICENSE-2.0
//
//    Unless required by applicable law or agreed to in writing, software
//    distributed under the License is distributed on an "AS IS" BASIS,
//    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//    See the License for the specific language governing permissions and
//    limitations under the License.
//
//
// --- LLVM Exceptions to the Apache 2.0 License ----
//
// As an exception, if, as a result of your compiling your source code, portions
// of this Software are embedded into an Object form of such source code, you
// may redistribute such embedded portions in such Object form without complying
// with the conditions of Sections 4(a), 4(b) and 4(d) of the License.
//
// In addition, if you combine or link compiled forms of this Software with
// software that is licensed under the GPLv2 ("Combined Software") and if a
// court of competent jurisdiction determines that the patent provision (Section
// 3), the indemnity provision (Section 9) or other Section of the License
// conflicts with the conditions of the GPLv2, you may retroactively and
// prospectively choose to deem waived or otherwise exclude such Section(s) of
// the License, but only in their entirety and only with respect to the Combined
// Software.
//
// MIT.txt
// Permission is hereby granted, free of charge, to any
// person obtaining a copy of this software and associated
// documentation files (the "Software"), to deal in the
// Software without restriction, including without
// limitation the rights to use, copy, modify, merge,
// publish, distribute, sublicense, and/or sell copies of
// the Software, and to permit persons to whom the Software
// is furnished to do so, subject to the following
// conditions:
//
// The above copyright notice and this permission notice
// shall be included in all copies or substantial portions
// of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF
// ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED
// TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
// PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
// CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
// OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
// IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
// DEALINGS IN THE SOFTWARE.
//
// binaryen-Apache.txt
// Apache License
//                            Version 2.0, January 2004
//                         http://www.apache.org/licenses/
//
//    TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION
//
//    1. Definitions.
//
//       "License" shall mean the terms and conditions for use, reproduction,
//       and distribution as defined by Sections 1 through 9 of this document.
//
//       "Licensor" shall mean the copyright owner or entity authorized by
//       the copyright owner that is granting the License.
//
//       "Legal Entity" shall mean the union of the acting entity and all
//       other entities that control, are controlled by, or are under common
//       control with that entity. For the purposes of this definition,
//       "control" means (i) the power, direct or indirect, to cause the
//       direction or management of such entity, whether by contract or
//       otherwise, or (ii) ownership of fifty percent (50%) or more of the
//       outstanding shares, or (iii) beneficial ownership of such entity.
//
//       "You" (or "Your") shall mean an individual or Legal Entity
//       exercising permissions granted by this License.
//
//       "Source" form shall mean the preferred form for making modifications,
//       including but not limited to software source code, documentation
//       source, and configuration files.
//
//       "Object" form shall mean any form resulting from mechanical
//       transformation or translation of a Source form, including but
//       not limited to compiled object code, generated documentation,
//       and conversions to other media types.
//
//       "Work" shall mean the work of authorship, whether in Source or
//       Object form, made available under the License, as indicated by a
//       copyright notice that is included in or attached to the work
//       (an example is provided in the Appendix below).
//
//       "Derivative Works" shall mean any work, whether in Source or Object
//       form, that is based on (or derived from) the Work and for which the
//       editorial revisions, annotations, elaborations, or other modifications
//       represent, as a whole, an original work of authorship. For the purposes
//       of this License, Derivative Works shall not include works that remain
//       separable from, or merely link (or bind by name) to the interfaces of,
//       the Work and Derivative Works thereof.
//
//       "Contribution" shall mean any work of authorship, including
//       the original version of the Work and any modifications or additions
//       to that Work or Derivative Works thereof, that is intentionally
//       submitted to Licensor for inclusion in the Work by the copyright owner
//       or by an individual or Legal Entity authorized to submit on behalf of
//       the copyright owner. For the purposes of this definition, "submitted"
//       means any form of electronic, verbal, or written communication sent
//       to the Licensor or its representatives, including but not limited to
//       communication on electronic mailing lists, source code control systems,
//       and issue tracking systems that are managed by, or on behalf of, the
//       Licensor for the purpose of discussing and improving the Work, but
//       excluding communication that is conspicuously marked or otherwise
//       designated in writing by the copyright owner as "Not a Contribution."
//
//       "Contributor" shall mean Licensor and any individual or Legal Entity
//       on behalf of whom a Contribution has been received by Licensor and
//       subsequently incorporated within the Work.
//
//    2. Grant of Copyright License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       copyright license to reproduce, prepare Derivative Works of,
//       publicly display, publicly perform, sublicense, and distribute the
//       Work and such Derivative Works in Source or Object form.
//
//    3. Grant of Patent License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       (except as stated in this section) patent license to make, have made,
//       use, offer to sell, sell, import, and otherwise transfer the Work,
//       where such license applies only to those patent claims licensable
//       by such Contributor that are necessarily infringed by their
//       Contribution(s) alone or by combination of their Contribution(s)
//       with the Work to which such Contribution(s) was submitted. If You
//       institute patent litigation against any entity (including a
//       cross-claim or counterclaim in a lawsuit) alleging that the Work
//       or a Contribution incorporated within the Work constitutes direct
//       or contributory patent infringement, then any patent licenses
//       granted to You under this License for that Work shall terminate
//       as of the date such litigation is filed.
//
//    4. Redistribution. You may reproduce and distribute copies of the
//       Work or Derivative Works thereof in any medium, with or without
//       modifications, and in Source or Object form, provided that You
//       meet the following conditions:
//
//       (a) You must give any other recipients of the Work or
//           Derivative Works a copy of this License; and
//
//       (b) You must cause any modified files to carry prominent notices
//           stating that You changed the files; and
//
//       (c) You must retain, in the Source form of any Derivative Works
//           that You distribute, all copyright, patent, trademark, and
//           attribution notices from the Source form of the Work,
//           excluding those notices that do not pertain to any part of
//           the Derivative Works; and
//
//       (d) If the Work includes a "NOTICE" text file as part of its
//           distribution, then any Derivative Works that You distribute must
//           include a readable copy of the attribution notices contained
//           within such NOTICE file, excluding those notices that do not
//           pertain to any part of the Derivative Works, in at least one
//           of the following places: within a NOTICE text file distributed
//           as part of the Derivative Works; within the Source form or
//           documentation, if provided along with the Derivative Works; or,
//           within a display generated by the Derivative Works, if and
//           wherever such third-party notices normally appear. The contents
//           of the NOTICE file are for informational purposes only and
//           do not modify the License. You may add Your own attribution
//           notices within Derivative Works that You distribute, alongside
//           or as an addendum to the NOTICE text from the Work, provided
//           that such additional attribution notices cannot be construed
//           as modifying the License.
//
//       You may add Your own copyright statement to Your modifications and
//       may provide additional or different license terms and conditions
//       for use, reproduction, or distribution of Your modifications, or
//       for any such Derivative Works as a whole, provided Your use,
//       reproduction, and distribution of the Work otherwise complies with
//       the conditions stated in this License.
//
//    5. Submission of Contributions. Unless You explicitly state otherwise,
//       any Contribution intentionally submitted for inclusion in the Work
//       by You to the Licensor shall be under the terms and conditions of
//       this License, without any additional terms or conditions.
//       Notwithstanding the above, nothing herein shall supersede or modify
//       the terms of any separate license agreement you may have executed
//       with Licensor regarding such Contributions.
//
//    6. Trademarks. This License does not grant permission to use the trade
//       names, trademarks, service marks, or product names of the Licensor,
//       except as required for reasonable and customary use in describing the
//       origin of the Work and reproducing the content of the NOTICE file.
//
//    7. Disclaimer of Warranty. Unless required by applicable law or
//       agreed to in writing, Licensor provides the Work (and each
//       Contributor provides its Contributions) on an "AS IS" BASIS,
//       WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
//       implied, including, without limitation, any warranties or conditions
//       of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
//       PARTICULAR PURPOSE. You are solely responsible for determining the
//       appropriateness of using or redistributing the Work and assume any
//       risks associated with Your exercise of permissions under this License.
//
//    8. Limitation of Liability. In no event and under no legal theory,
//       whether in tort (including negligence), contract, or otherwise,
//       unless required by applicable law (such as deliberate and grossly
//       negligent acts) or agreed to in writing, shall any Contributor be
//       liable to You for damages, including any direct, indirect, special,
//       incidental, or consequential damages of any character arising as a
//       result of this License or out of the use or inability to use the
//       Work (including but not limited to damages for loss of goodwill,
//       work stoppage, computer failure or malfunction, or any and all
//       other commercial damages or losses), even if such Contributor
//       has been advised of the possibility of such damages.
//
//    9. Accepting Warranty or Additional Liability. While redistributing
//       the Work or Derivative Works thereof, You may choose to offer,
//       and charge a fee for, acceptance of support, warranty, indemnity,
//       or other liability obligations and/or rights consistent with this
//       License. However, in accepting such obligations, You may act only
//       on Your own behalf and on Your sole responsibility, not on behalf
//       of any other Contributor, and only if You agree to indemnify,
//       defend, and hold each Contributor harmless for any liability
//       incurred by, or claims asserted against, such Contributor by reason
//       of your accepting any such warranty or additional liability.
//
//    END OF TERMS AND CONDITIONS
//
//    APPENDIX: How to apply the Apache License to your work.
//
//       To apply the Apache License to your work, attach the following
//       boilerplate notice, with the fields enclosed by brackets "{}"
//       replaced with your own identifying information. (Don't include
//       the brackets!)  The text should be enclosed in the appropriate
//       comment syntax for the file format. We also recommend that a
//       file or class name and description of purpose be included on the
//       same "printed page" as the copyright notice for easier
//       identification within third-party archives.
//
//    Copyright {yyyy} {name of copyright owner}
//
//    Licensed under the Apache License, Version 2.0 (the "License");
//    you may not use this file except in compliance with the License.
//    You may obtain a copy of the License at
//
//        http://www.apache.org/licenses/LICENSE-2.0
//
//    Unless required by applicable law or agreed to in writing, software
//    distributed under the License is distributed on an "AS IS" BASIS,
//    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//    See the License for the specific language governing permissions and
//    limitations under the License.
//
// cloudlibc.txt
// Copyright (c) 2015-2017 Nuxi (https://nuxi.nl/) and contributors.
//
// Redistribution and use in source and binary forms, with or without
// modification, are permitted provided that the following conditions
// are met:
// 1. Redistributions of source code must retain the above copyright
//    notice, this list of conditions and the following disclaimer.
// 2. Redistributions in binary form must reproduce the above copyright
//    notice, this list of conditions and the following disclaimer in the
//    documentation and/or other materials provided with the distribution.
//
// THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS ``AS IS'' AND
// ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
// ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
// FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
// DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
// OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
// HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
// LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
// OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
// SUCH DAMAGE.
//
// compiler-rt.txt
// ==============================================================================
// The LLVM Project is under the Apache License v2.0 with LLVM Exceptions:
// ==============================================================================
//
//                                  Apache License
//                            Version 2.0, January 2004
//                         http://www.apache.org/licenses/
//
//     TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION
//
//     1. Definitions.
//
//       "License" shall mean the terms and conditions for use, reproduction,
//       and distribution as defined by Sections 1 through 9 of this document.
//
//       "Licensor" shall mean the copyright owner or entity authorized by
//       the copyright owner that is granting the License.
//
//       "Legal Entity" shall mean the union of the acting entity and all
//       other entities that control, are controlled by, or are under common
//       control with that entity. For the purposes of this definition,
//       "control" means (i) the power, direct or indirect, to cause the
//       direction or management of such entity, whether by contract or
//       otherwise, or (ii) ownership of fifty percent (50%) or more of the
//       outstanding shares, or (iii) beneficial ownership of such entity.
//
//       "You" (or "Your") shall mean an individual or Legal Entity
//       exercising permissions granted by this License.
//
//       "Source" form shall mean the preferred form for making modifications,
//       including but not limited to software source code, documentation
//       source, and configuration files.
//
//       "Object" form shall mean any form resulting from mechanical
//       transformation or translation of a Source form, including but
//       not limited to compiled object code, generated documentation,
//       and conversions to other media types.
//
//       "Work" shall mean the work of authorship, whether in Source or
//       Object form, made available under the License, as indicated by a
//       copyright notice that is included in or attached to the work
//       (an example is provided in the Appendix below).
//
//       "Derivative Works" shall mean any work, whether in Source or Object
//       form, that is based on (or derived from) the Work and for which the
//       editorial revisions, annotations, elaborations, or other modifications
//       represent, as a whole, an original work of authorship. For the purposes
//       of this License, Derivative Works shall not include works that remain
//       separable from, or merely link (or bind by name) to the interfaces of,
//       the Work and Derivative Works thereof.
//
//       "Contribution" shall mean any work of authorship, including
//       the original version of the Work and any modifications or additions
//       to that Work or Derivative Works thereof, that is intentionally
//       submitted to Licensor for inclusion in the Work by the copyright owner
//       or by an individual or Legal Entity authorized to submit on behalf of
//       the copyright owner. For the purposes of this definition, "submitted"
//       means any form of electronic, verbal, or written communication sent
//       to the Licensor or its representatives, including but not limited to
//       communication on electronic mailing lists, source code control systems,
//       and issue tracking systems that are managed by, or on behalf of, the
//       Licensor for the purpose of discussing and improving the Work, but
//       excluding communication that is conspicuously marked or otherwise
//       designated in writing by the copyright owner as "Not a Contribution."
//
//       "Contributor" shall mean Licensor and any individual or Legal Entity
//       on behalf of whom a Contribution has been received by Licensor and
//       subsequently incorporated within the Work.
//
//     2. Grant of Copyright License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       copyright license to reproduce, prepare Derivative Works of,
//       publicly display, publicly perform, sublicense, and distribute the
//       Work and such Derivative Works in Source or Object form.
//
//     3. Grant of Patent License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       (except as stated in this section) patent license to make, have made,
//       use, offer to sell, sell, import, and otherwise transfer the Work,
//       where such license applies only to those patent claims licensable
//       by such Contributor that are necessarily infringed by their
//       Contribution(s) alone or by combination of their Contribution(s)
//       with the Work to which such Contribution(s) was submitted. If You
//       institute patent litigation against any entity (including a
//       cross-claim or counterclaim in a lawsuit) alleging that the Work
//       or a Contribution incorporated within the Work constitutes direct
//       or contributory patent infringement, then any patent licenses
//       granted to You under this License for that Work shall terminate
//       as of the date such litigation is filed.
//
//     4. Redistribution. You may reproduce and distribute copies of the
//       Work or Derivative Works thereof in any medium, with or without
//       modifications, and in Source or Object form, provided that You
//       meet the following conditions:
//
//       (a) You must give any other recipients of the Work or
//           Derivative Works a copy of this License; and
//
//       (b) You must cause any modified files to carry prominent notices
//           stating that You changed the files; and
//
//       (c) You must retain, in the Source form of any Derivative Works
//           that You distribute, all copyright, patent, trademark, and
//           attribution notices from the Source form of the Work,
//           excluding those notices that do not pertain to any part of
//           the Derivative Works; and
//
//       (d) If the Work includes a "NOTICE" text file as part of its
//           distribution, then any Derivative Works that You distribute must
//           include a readable copy of the attribution notices contained
//           within such NOTICE file, excluding those notices that do not
//           pertain to any part of the Derivative Works, in at least one
//           of the following places: within a NOTICE text file distributed
//           as part of the Derivative Works; within the Source form or
//           documentation, if provided along with the Derivative Works; or,
//           within a display generated by the Derivative Works, if and
//           wherever such third-party notices normally appear. The contents
//           of the NOTICE file are for informational purposes only and
//           do not modify the License. You may add Your own attribution
//           notices within Derivative Works that You distribute, alongside
//           or as an addendum to the NOTICE text from the Work, provided
//           that such additional attribution notices cannot be construed
//           as modifying the License.
//
//       You may add Your own copyright statement to Your modifications and
//       may provide additional or different license terms and conditions
//       for use, reproduction, or distribution of Your modifications, or
//       for any such Derivative Works as a whole, provided Your use,
//       reproduction, and distribution of the Work otherwise complies with
//       the conditions stated in this License.
//
//     5. Submission of Contributions. Unless You explicitly state otherwise,
//       any Contribution intentionally submitted for inclusion in the Work
//       by You to the Licensor shall be under the terms and conditions of
//       this License, without any additional terms or conditions.
//       Notwithstanding the above, nothing herein shall supersede or modify
//       the terms of any separate license agreement you may have executed
//       with Licensor regarding such Contributions.
//
//     6. Trademarks. This License does not grant permission to use the trade
//       names, trademarks, service marks, or product names of the Licensor,
//       except as required for reasonable and customary use in describing the
//       origin of the Work and reproducing the content of the NOTICE file.
//
//     7. Disclaimer of Warranty. Unless required by applicable law or
//       agreed to in writing, Licensor provides the Work (and each
//       Contributor provides its Contributions) on an "AS IS" BASIS,
//       WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
//       implied, including, without limitation, any warranties or conditions
//       of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
//       PARTICULAR PURPOSE. You are solely responsible for determining the
//       appropriateness of using or redistributing the Work and assume any
//       risks associated with Your exercise of permissions under this License.
//
//     8. Limitation of Liability. In no event and under no legal theory,
//       whether in tort (including negligence), contract, or otherwise,
//       unless required by applicable law (such as deliberate and grossly
//       negligent acts) or agreed to in writing, shall any Contributor be
//       liable to You for damages, including any direct, indirect, special,
//       incidental, or consequential damages of any character arising as a
//       result of this License or out of the use or inability to use the
//       Work (including but not limited to damages for loss of goodwill,
//       work stoppage, computer failure or malfunction, or any and all
//       other commercial damages or losses), even if such Contributor
//       has been advised of the possibility of such damages.
//
//     9. Accepting Warranty or Additional Liability. While redistributing
//       the Work or Derivative Works thereof, You may choose to offer,
//       and charge a fee for, acceptance of support, warranty, indemnity,
//       or other liability obligations and/or rights consistent with this
//       License. However, in accepting such obligations, You may act only
//       on Your own behalf and on Your sole responsibility, not on behalf
//       of any other Contributor, and only if You agree to indemnify,
//       defend, and hold each Contributor harmless for any liability
//       incurred by, or claims asserted against, such Contributor by reason
//       of your accepting any such warranty or additional liability.
//
//     END OF TERMS AND CONDITIONS
//
//     APPENDIX: How to apply the Apache License to your work.
//
//       To apply the Apache License to your work, attach the following
//       boilerplate notice, with the fields enclosed by brackets "[]"
//       replaced with your own identifying information. (Don't include
//       the brackets!)  The text should be enclosed in the appropriate
//       comment syntax for the file format. We also recommend that a
//       file or class name and description of purpose be included on the
//       same "printed page" as the copyright notice for easier
//       identification within third-party archives.
//
//     Copyright [yyyy] [name of copyright owner]
//
//     Licensed under the Apache License, Version 2.0 (the "License");
//     you may not use this file except in compliance with the License.
//     You may obtain a copy of the License at
//
//        http://www.apache.org/licenses/LICENSE-2.0
//
//     Unless required by applicable law or agreed to in writing, software
//     distributed under the License is distributed on an "AS IS" BASIS,
//     WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//     See the License for the specific language governing permissions and
//     limitations under the License.
//
//
// ---- LLVM Exceptions to the Apache 2.0 License ----
//
// As an exception, if, as a result of your compiling your source code, portions
// of this Software are embedded into an Object form of such source code, you
// may redistribute such embedded portions in such Object form without complying
// with the conditions of Sections 4(a), 4(b) and 4(d) of the License.
//
// In addition, if you combine or link compiled forms of this Software with
// software that is licensed under the GPLv2 ("Combined Software") and if a
// court of competent jurisdiction determines that the patent provision (Section
// 3), the indemnity provision (Section 9) or other Section of the License
// conflicts with the conditions of the GPLv2, you may retroactively and
// prospectively choose to deem waived or otherwise exclude such Section(s) of
// the License, but only in their entirety and only with respect to the Combined
// Software.
//
// ==============================================================================
// Software from third parties included in the LLVM Project:
// ==============================================================================
// The LLVM Project contains third party software which is under different license
// terms. All such code will be identified clearly using at least one of two
// mechanisms:
// 1) It will be in a separate directory tree with its own `LICENSE.txt` or
//    `LICENSE` file at the top containing the specific license and restrictions
//    which apply to that software, or
// 2) It will contain specific license and restriction terms at the top of every
//    file.
//
// ==============================================================================
// Legacy LLVM License (https://llvm.org/docs/DeveloperPolicy.html#legacy):
// ==============================================================================
//
// The compiler_rt library is dual licensed under both the University of Illinois
// "BSD-Like" license and the MIT license.  As a user of this code you may choose
// to use it under either license.  As a contributor, you agree to allow your code
// to be used under both.
//
// Full text of the relevant licenses is included below.
//
// ==============================================================================
//
// University of Illinois/NCSA
// Open Source License
//
// Copyright (c) 2009-2019 by the contributors listed in CREDITS.TXT
//
// All rights reserved.
//
// Developed by:
//
//     LLVM Team
//
//     University of Illinois at Urbana-Champaign
//
//     http://llvm.org
//
// Permission is hereby granted, free of charge, to any person obtaining a copy of
// this software and associated documentation files (the "Software"), to deal with
// the Software without restriction, including without limitation the rights to
// use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
// of the Software, and to permit persons to whom the Software is furnished to do
// so, subject to the following conditions:
//
//     * Redistributions of source code must retain the above copyright notice,
//       this list of conditions and the following disclaimers.
//
//     * Redistributions in binary form must reproduce the above copyright notice,
//       this list of conditions and the following disclaimers in the
//       documentation and/or other materials provided with the distribution.
//
//     * Neither the names of the LLVM Team, University of Illinois at
//       Urbana-Champaign, nor the names of its contributors may be used to
//       endorse or promote products derived from this Software without specific
//       prior written permission.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
// FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
// CONTRIBUTORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS WITH THE
// SOFTWARE.
//
// ==============================================================================
//
// Copyright (c) 2009-2015 by the contributors listed in CREDITS.TXT
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
// THE SOFTWARE.
//
// libcxx.txt
// ==============================================================================
// The LLVM Project is under the Apache License v2.0 with LLVM Exceptions:
// ==============================================================================
//
//                                  Apache License
//                            Version 2.0, January 2004
//                         http://www.apache.org/licenses/
//
//     TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION
//
//     1. Definitions.
//
//       "License" shall mean the terms and conditions for use, reproduction,
//       and distribution as defined by Sections 1 through 9 of this document.
//
//       "Licensor" shall mean the copyright owner or entity authorized by
//       the copyright owner that is granting the License.
//
//       "Legal Entity" shall mean the union of the acting entity and all
//       other entities that control, are controlled by, or are under common
//       control with that entity. For the purposes of this definition,
//       "control" means (i) the power, direct or indirect, to cause the
//       direction or management of such entity, whether by contract or
//       otherwise, or (ii) ownership of fifty percent (50%) or more of the
//       outstanding shares, or (iii) beneficial ownership of such entity.
//
//       "You" (or "Your") shall mean an individual or Legal Entity
//       exercising permissions granted by this License.
//
//       "Source" form shall mean the preferred form for making modifications,
//       including but not limited to software source code, documentation
//       source, and configuration files.
//
//       "Object" form shall mean any form resulting from mechanical
//       transformation or translation of a Source form, including but
//       not limited to compiled object code, generated documentation,
//       and conversions to other media types.
//
//       "Work" shall mean the work of authorship, whether in Source or
//       Object form, made available under the License, as indicated by a
//       copyright notice that is included in or attached to the work
//       (an example is provided in the Appendix below).
//
//       "Derivative Works" shall mean any work, whether in Source or Object
//       form, that is based on (or derived from) the Work and for which the
//       editorial revisions, annotations, elaborations, or other modifications
//       represent, as a whole, an original work of authorship. For the purposes
//       of this License, Derivative Works shall not include works that remain
//       separable from, or merely link (or bind by name) to the interfaces of,
//       the Work and Derivative Works thereof.
//
//       "Contribution" shall mean any work of authorship, including
//       the original version of the Work and any modifications or additions
//       to that Work or Derivative Works thereof, that is intentionally
//       submitted to Licensor for inclusion in the Work by the copyright owner
//       or by an individual or Legal Entity authorized to submit on behalf of
//       the copyright owner. For the purposes of this definition, "submitted"
//       means any form of electronic, verbal, or written communication sent
//       to the Licensor or its representatives, including but not limited to
//       communication on electronic mailing lists, source code control systems,
//       and issue tracking systems that are managed by, or on behalf of, the
//       Licensor for the purpose of discussing and improving the Work, but
//       excluding communication that is conspicuously marked or otherwise
//       designated in writing by the copyright owner as "Not a Contribution."
//
//       "Contributor" shall mean Licensor and any individual or Legal Entity
//       on behalf of whom a Contribution has been received by Licensor and
//       subsequently incorporated within the Work.
//
//     2. Grant of Copyright License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       copyright license to reproduce, prepare Derivative Works of,
//       publicly display, publicly perform, sublicense, and distribute the
//       Work and such Derivative Works in Source or Object form.
//
//     3. Grant of Patent License. Subject to the terms and conditions of
//       this License, each Contributor hereby grants to You a perpetual,
//       worldwide, non-exclusive, no-charge, royalty-free, irrevocable
//       (except as stated in this section) patent license to make, have made,
//       use, offer to sell, sell, import, and otherwise transfer the Work,
//       where such license applies only to those patent claims licensable
//       by such Contributor that are necessarily infringed by their
//       Contribution(s) alone or by combination of their Contribution(s)
//       with the Work to which such Contribution(s) was submitted. If You
//       institute patent litigation against any entity (including a
//       cross-claim or counterclaim in a lawsuit) alleging that the Work
//       or a Contribution incorporated within the Work constitutes direct
//       or contributory patent infringement, then any patent licenses
//       granted to You under this License for that Work shall terminate
//       as of the date such litigation is filed.
//
//     4. Redistribution. You may reproduce and distribute copies of the
//       Work or Derivative Works thereof in any medium, with or without
//       modifications, and in Source or Object form, provided that You
//       meet the following conditions:
//
//       (a) You must give any other recipients of the Work or
//           Derivative Works a copy of this License; and
//
//       (b) You must cause any modified files to carry prominent notices
//           stating that You changed the files; and
//
//       (c) You must retain, in the Source form of any Derivative Works
//           that You distribute, all copyright, patent, trademark, and
//           attribution notices from the Source form of the Work,
//           excluding those notices that do not pertain to any part of
//           the Derivative Works; and
//
//       (d) If the Work includes a "NOTICE" text file as part of its
//           distribution, then any Derivative Works that You distribute must
//           include a readable copy of the attribution notices contained
//           within such NOTICE file, excluding those notices that do not
//           pertain to any part of the Derivative Works, in at least one
//           of the following places: within a NOTICE text file distributed
//           as part of the Derivative Works; within the Source form or
//           documentation, if provided along with the Derivative Works; or,
//           within a display generated by the Derivative Works, if and
//           wherever such third-party notices normally appear. The contents
//           of the NOTICE file are for informational purposes only and
//           do not modify the License. You may add Your own attribution
//           notices within Derivative Works that You distribute, alongside
//           or as an addendum to the NOTICE text from the Work, provided
//           that such additional attribution notices cannot be construed
//           as modifying the License.
//
//       You may add Your own copyright statement to Your modifications and
//       may provide additional or different license terms and conditions
//       for use, reproduction, or distribution of Your modifications, or
//       for any such Derivative Works as a whole, provided Your use,
//       reproduction, and distribution of the Work otherwise complies with
//       the conditions stated in this License.
//
//     5. Submission of Contributions. Unless You explicitly state otherwise,
//       any Contribution intentionally submitted for inclusion in the Work
//       by You to the Licensor shall be under the terms and conditions of
//       this License, without any additional terms or conditions.
//       Notwithstanding the above, nothing herein shall supersede or modify
//       the terms of any separate license agreement you may have executed
//       with Licensor regarding such Contributions.
//
//     6. Trademarks. This License does not grant permission to use the trade
//       names, trademarks, service marks, or product names of the Licensor,
//       except as required for reasonable and customary use in describing the
//       origin of the Work and reproducing the content of the NOTICE file.
//
//     7. Disclaimer of Warranty. Unless required by applicable law or
//       agreed to in writing, Licensor provides the Work (and each
//       Contributor provides its Contributions) on an "AS IS" BASIS,
//       WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
//       implied, including, without limitation, any warranties or conditions
//       of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
//       PARTICULAR PURPOSE. You are solely responsible for determining the
//       appropriateness of using or redistributing the Work and assume any
//       risks associated with Your exercise of permissions under this License.
//
//     8. Limitation of Liability. In no event and under no legal theory,
//       whether in tort (including negligence), contract, or otherwise,
//       unless required by applicable law (such as deliberate and grossly
//       negligent acts) or agreed to in writing, shall any Contributor be
//       liable to You for damages, including any direct, indirect, special,
//       incidental, or consequential damages of any character arising as a
//       result of this License or out of the use or inability to use the
//       Work (including but not limited to damages for loss of goodwill,
//       work stoppage, computer failure or malfunction, or any and all
//       other commercial damages or losses), even if such Contributor
//       has been advised of the possibility of such damages.
//
//     9. Accepting Warranty or Additional Liability. While redistributing
//       the Work or Derivative Works thereof, You may choose to offer,
//       and charge a fee for, acceptance of support, warranty, indemnity,
//       or other liability obligations and/or rights consistent with this
//       License. However, in accepting such obligations, You may act only
//       on Your own behalf and on Your sole responsibility, not on behalf
//       of any other Contributor, and only if You agree to indemnify,
//       defend, and hold each Contributor harmless for any liability
//       incurred by, or claims asserted against, such Contributor by reason
//       of your accepting any such warranty or additional liability.
//
//     END OF TERMS AND CONDITIONS
//
//     APPENDIX: How to apply the Apache License to your work.
//
//       To apply the Apache License to your work, attach the following
//       boilerplate notice, with the fields enclosed by brackets "[]"
//       replaced with your own identifying information. (Don't include
//       the brackets!)  The text should be enclosed in the appropriate
//       comment syntax for the file format. We also recommend that a
//       file or class name and description of purpose be included on the
//       same "printed page" as the copyright notice for easier
//       identification within third-party archives.
//
//     Copyright [yyyy] [name of copyright owner]
//
//     Licensed under the Apache License, Version 2.0 (the "License");
//     you may not use this file except in compliance with the License.
//     You may obtain a copy of the License at
//
//        http://www.apache.org/licenses/LICENSE-2.0
//
//     Unless required by applicable law or agreed to in writing, software
//     distributed under the License is distributed on an "AS IS" BASIS,
//     WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//     See the License for the specific language governing permissions and
//     limitations under the License.
//
//
// ---- LLVM Exceptions to the Apache 2.0 License ----
//
// As an exception, if, as a result of your compiling your source code, portions
// of this Software are embedded into an Object form of such source code, you
// may redistribute such embedded portions in such Object form without complying
// with the conditions of Sections 4(a), 4(b) and 4(d) of the License.
//
// In addition, if you combine or link compiled forms of this Software with
// software that is licensed under the GPLv2 ("Combined Software") and if a
// court of competent jurisdiction determines that the patent provision (Section
// 3), the indemnity provision (Section 9) or other Section of the License
// conflicts with the conditions of the GPLv2, you may retroactively and
// prospectively choose to deem waived or otherwise exclude such Section(s) of
// the License, but only in their entirety and only with respect to the Combined
// Software.
//
// ==============================================================================
// Software from third parties included in the LLVM Project:
// ==============================================================================
// The LLVM Project contains third party software which is under different license
// terms. All such code will be identified clearly using at least one of two
// mechanisms:
// 1) It will be in a separate directory tree with its own `LICENSE.txt` or
//    `LICENSE` file at the top containing the specific license and restrictions
//    which apply to that software, or
// 2) It will contain specific license and restriction terms at the top of every
//    file.
//
// ==============================================================================
// Legacy LLVM License (https://llvm.org/docs/DeveloperPolicy.html#legacy):
// ==============================================================================
//
// The libc++ library is dual licensed under both the University of Illinois
// "BSD-Like" license and the MIT license.  As a user of this code you may choose
// to use it under either license.  As a contributor, you agree to allow your code
// to be used under both.
//
// Full text of the relevant licenses is included below.
//
// ==============================================================================
//
// University of Illinois/NCSA
// Open Source License
//
// Copyright (c) 2009-2019 by the contributors listed in CREDITS.TXT
//
// All rights reserved.
//
// Developed by:
//
//     LLVM Team
//
//     University of Illinois at Urbana-Champaign
//
//     http://llvm.org
//
// Permission is hereby granted, free of charge, to any person obtaining a copy of
// this software and associated documentation files (the "Software"), to deal with
// the Software without restriction, including without limitation the rights to
// use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
// of the Software, and to permit persons to whom the Software is furnished to do
// so, subject to the following conditions:
//
//     * Redistributions of source code must retain the above copyright notice,
//       this list of conditions and the following disclaimers.
//
//     * Redistributions in binary form must reproduce the above copyright notice,
//       this list of conditions and the following disclaimers in the
//       documentation and/or other materials provided with the distribution.
//
//     * Neither the names of the LLVM Team, University of Illinois at
//       Urbana-Champaign, nor the names of its contributors may be used to
//       endorse or promote products derived from this Software without specific
//       prior written permission.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
// FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
// CONTRIBUTORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS WITH THE
// SOFTWARE.
//
// ==============================================================================
//
// Copyright (c) 2009-2014 by the contributors listed in CREDITS.TXT
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
// THE SOFTWARE.
//
// musl-COPYRIGHT.txt
// musl as a whole is licensed under the following standard MIT license:
//
// ----------------------------------------------------------------------
// Copyright © 2005-2020 Rich Felker, et al.
//
// Permission is hereby granted, free of charge, to any person obtaining
// a copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to
// permit persons to whom the Software is furnished to do so, subject to
// the following conditions:
//
// The above copyright notice and this permission notice shall be
// included in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
// EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
// IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
// CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
// TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
// SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
// ----------------------------------------------------------------------
//
// Authors/contributors include:
//
// A. Wilcox
// Ada Worcester
// Alex Dowad
// Alex Suykov
// Alexander Monakov
// Andre McCurdy
// Andrew Kelley
// Anthony G. Basile
// Aric Belsito
// Arvid Picciani
// Bartosz Brachaczek
// Benjamin Peterson
// Bobby Bingham
// Boris Brezillon
// Brent Cook
// Chris Spiegel
// Clément Vasseur
// Daniel Micay
// Daniel Sabogal
// Daurnimator
// David Carlier
// David Edelsohn
// Denys Vlasenko
// Dmitry Ivanov
// Dmitry V. Levin
// Drew DeVault
// Emil Renner Berthing
// Fangrui Song
// Felix Fietkau
// Felix Janda
// Gianluca Anzolin
// Hauke Mehrtens
// He X
// Hiltjo Posthuma
// Isaac Dunham
// Jaydeep Patil
// Jens Gustedt
// Jeremy Huntwork
// Jo-Philipp Wich
// Joakim Sindholt
// John Spencer
// Julien Ramseier
// Justin Cormack
// Kaarle Ritvanen
// Khem Raj
// Kylie McClain
// Leah Neukirchen
// Luca Barbato
// Luka Perkov
// Lynn Ochs
// M Farkas-Dyck (Strake)
// Mahesh Bodapati
// Markus Wichmann
// Masanori Ogino
// Michael Clark
// Michael Forney
// Mikhail Kremnyov
// Natanael Copa
// Nicholas J. Kain
// orc
// Pascal Cuoq
// Patrick Oppenlander
// Petr Hosek
// Petr Skocik
// Pierre Carrier
// Reini Urban
// Rich Felker
// Richard Pennington
// Ryan Fairfax
// Samuel Holland
// Segev Finer
// Shiz
// sin
// Solar Designer
// Stefan Kristiansson
// Stefan O'Rear
// Szabolcs Nagy
// Timo Teräs
// Trutz Behn
// Will Dietz
// William Haddon
// William Pitcock
//
// Portions of this software are derived from third-party works licensed
// under terms compatible with the above MIT license:
//
// The TRE regular expression implementation (src/regex/reg* and
// src/regex/tre*) is Copyright © 2001-2008 Ville Laurikari and licensed
// under a 2-clause BSD license (license text in the source files). The
// included version has been heavily modified by Rich Felker in 2012, in
// the interests of size, simplicity, and namespace cleanliness.
//
// Much of the math library code (src/math/* and src/complex/*) is
// Copyright © 1993,2004 Sun Microsystems or
// Copyright © 2003-2011 David Schultz or
// Copyright © 2003-2009 Steven G. Kargl or
// Copyright © 2003-2009 Bruce D. Evans or
// Copyright © 2008 Stephen L. Moshier or
// Copyright © 2017-2018 Arm Limited
// and labelled as such in comments in the individual source files. All
// have been licensed under extremely permissive terms.
//
// The ARM memcpy code (src/string/arm/memcpy.S) is Copyright © 2008
// The Android Open Source Project and is licensed under a two-clause BSD
// license. It was taken from Bionic libc, used on Android.
//
// The AArch64 memcpy and memset code (src/string/aarch64/*) are
// Copyright © 1999-2019, Arm Limited.
//
// The implementation of DES for crypt (src/crypt/crypt_des.c) is
// Copyright © 1994 David Burren. It is licensed under a BSD license.
//
// The implementation of blowfish crypt (src/crypt/crypt_blowfish.c) was
// originally written by Solar Designer and placed into the public
// domain. The code also comes with a fallback permissive license for use
// in jurisdictions that may not recognize the public domain.
//
// The smoothsort implementation (src/stdlib/qsort.c) is Copyright © 2011
// Lynn Ochs and is licensed under an MIT-style license.
//
// The x86_64 port was written by Nicholas J. Kain and is licensed under
// the standard MIT terms.
//
// The mips and microblaze ports were originally written by Richard
// Pennington for use in the ellcc project. The original code was adapted
// by Rich Felker for build system and code conventions during upstream
// integration. It is licensed under the standard MIT terms.
//
// The mips64 port was contributed by Imagination Technologies and is
// licensed under the standard MIT terms.
//
// The powerpc port was also originally written by Richard Pennington,
// and later supplemented and integrated by John Spencer. It is licensed
// under the standard MIT terms.
//
// All other files which have no copyright comments are original works
// produced specifically for use as part of this library, written either
// by Rich Felker, the main author of the library, or by one or more
// contibutors listed above. Details on authorship of individual files
// can be found in the git version control history of the project. The
// omission of copyright and license comments in each file is in the
// interest of source tree size.
//
// In addition, permission is hereby granted for all public header files
// (include/* and arch/*/bits/*) and crt files intended to be linked into
// applications (crt/*, ldso/dlstart.c, and arch/*/crt_arch.h) to omit
// the copyright notice and permission notice otherwise required by the
// license, and to use these files without any requirement of
// attribution. These files include substantial contributions from:
//
// Bobby Bingham
// John Spencer
// Nicholas J. Kain
// Rich Felker
// Richard Pennington
// Stefan Kristiansson
// Szabolcs Nagy
//
// all of whom have explicitly granted such permission.
//
// This file previously contained text expressing a belief that most of
// the files covered by the above exception were sufficiently trivial not
// to be subject to copyright, resulting in confusion over whether it
// negated the permissions granted in the license. In the spirit of
// permissive licensing, and of not having licensing issues being an
// obstacle to adoption, that text has been removed.
//
// wasi-libc.txt
// wasi-libc as a whole is multi-licensed under the
// Apache License v2.0 with LLVM Exceptions, the Apache License v2.0, and
// the MIT License. See the LICENSE-APACHE-LLVM, LICENSE-APACHE and LICENSE-MIT
// files, respectively, for details.
//
// Portions of this software are derived from third-party works covered by
// their own licenses:
//
// dlmalloc/                     - CC0; see the notice in malloc.c for details
// emmalloc/                     - MIT; see the notice in emmalloc.c for details
// libc-bottom-half/cloudlibc/   - BSD-2-Clause; see the LICENSE file for details
// libc-top-half/musl/           - MIT; see the COPYRIGHT file for details
// fts/musl-fts/                 - BSD-3-Clause; see the COPYING file for details
//
// wasi-libc's changes to these files are multi-licensed under the
// Apache License v2.0 with LLVM Exceptions, the Apache License v2.0,
// the MIT License, and the original licenses of the third-party works.
//
(function(root) {
  'use strict';
  
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
    return uint8Array;
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 65536, "LSsgICAwWDB4AC0wWCswWCAwWC0weCsweCAweAB2ZWN0b3IAbmFuAGluZgBiYWRfYXJyYXlfbmV3X2xlbmd0aCB3YXMgdGhyb3duIGluIC1mbm8tZXhjZXB0aW9ucyBtb2RlAGJhZF9hbGxvYyB3YXMgdGhyb3duIGluIC1mbm8tZXhjZXB0aW9ucyBtb2RlAE5BTgBJTkYALgAobnVsbCkAbGVuZ3RoX2Vycm9yIHdhcyB0aHJvd24gaW4gLWZuby1leGNlcHRpb25zIG1vZGUgd2l0aCBtZXNzYWdlICIlcyIAbGliYysrYWJpOiAAU3VwcG9ydCBmb3IgZm9ybWF0dGluZyBsb25nIGRvdWJsZSB2YWx1ZXMgaXMgY3VycmVudGx5IGRpc2FibGVkLgpUbyBlbmFibGUgaXQsIGFkZCAtbGMtcHJpbnRzY2FuLWxvbmctZG91YmxlIHRvIHRoZSBsaW5rIGNvbW1hbmQuCg==");
  base64DecodeToExistingUint8Array(bufferView, 65920, "GQALABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZAAoKGRkZAwoHAAEbCQsYAAAJBgsAAAsABhkAAAAZGRk=");
  base64DecodeToExistingUint8Array(bufferView, 66001, "DgAAAAAAAAAAGQALDRkZGQANAAACAAkOAAAACQAOAAAO");
  base64DecodeToExistingUint8Array(bufferView, 66059, "DA==");
  base64DecodeToExistingUint8Array(bufferView, 66071, "EwAAAAATAAAAAAkMAAAAAAAMAAAM");
  base64DecodeToExistingUint8Array(bufferView, 66117, "EA==");
  base64DecodeToExistingUint8Array(bufferView, 66129, "DwAAAAQPAAAAAAkQAAAAAAAQAAAQ");
  base64DecodeToExistingUint8Array(bufferView, 66175, "Eg==");
  base64DecodeToExistingUint8Array(bufferView, 66187, "EQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoa");
  base64DecodeToExistingUint8Array(bufferView, 66242, "GgAAABoaGgAAAAAAAAk=");
  base64DecodeToExistingUint8Array(bufferView, 66291, "FA==");
  base64DecodeToExistingUint8Array(bufferView, 66303, "FwAAAAAXAAAAAAkUAAAAAAAUAAAU");
  base64DecodeToExistingUint8Array(bufferView, 66349, "Fg==");
  base64DecodeToExistingUint8Array(bufferView, 66361, "FQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVGAFN1Y2Nlc3MASWxsZWdhbCBieXRlIHNlcXVlbmNlAERvbWFpbiBlcnJvcgBSZXN1bHQgbm90IHJlcHJlc2VudGFibGUATm90IGEgdHR5AFBlcm1pc3Npb24gZGVuaWVkAE9wZXJhdGlvbiBub3QgcGVybWl0dGVkAE5vIHN1Y2ggZmlsZSBvciBkaXJlY3RvcnkATm8gc3VjaCBwcm9jZXNzAEZpbGUgZXhpc3RzAFZhbHVlIHRvbyBsYXJnZSBmb3IgZGF0YSB0eXBlAE5vIHNwYWNlIGxlZnQgb24gZGV2aWNlAE91dCBvZiBtZW1vcnkAUmVzb3VyY2UgYnVzeQBJbnRlcnJ1cHRlZCBzeXN0ZW0gY2FsbABSZXNvdXJjZSB0ZW1wb3JhcmlseSB1bmF2YWlsYWJsZQBJbnZhbGlkIHNlZWsAQ3Jvc3MtZGV2aWNlIGxpbmsAUmVhZC1vbmx5IGZpbGUgc3lzdGVtAERpcmVjdG9yeSBub3QgZW1wdHkAQ29ubmVjdGlvbiByZXNldCBieSBwZWVyAE9wZXJhdGlvbiB0aW1lZCBvdXQAQ29ubmVjdGlvbiByZWZ1c2VkAEhvc3QgaXMgdW5yZWFjaGFibGUAQWRkcmVzcyBpbiB1c2UAQnJva2VuIHBpcGUASS9PIGVycm9yAE5vIHN1Y2ggZGV2aWNlIG9yIGFkZHJlc3MATm8gc3VjaCBkZXZpY2UATm90IGEgZGlyZWN0b3J5AElzIGEgZGlyZWN0b3J5AFRleHQgZmlsZSBidXN5AEV4ZWMgZm9ybWF0IGVycm9yAEludmFsaWQgYXJndW1lbnQAQXJndW1lbnQgbGlzdCB0b28gbG9uZwBTeW1ib2xpYyBsaW5rIGxvb3AARmlsZW5hbWUgdG9vIGxvbmcAVG9vIG1hbnkgb3BlbiBmaWxlcyBpbiBzeXN0ZW0ATm8gZmlsZSBkZXNjcmlwdG9ycyBhdmFpbGFibGUAQmFkIGZpbGUgZGVzY3JpcHRvcgBObyBjaGlsZCBwcm9jZXNzAEJhZCBhZGRyZXNzAEZpbGUgdG9vIGxhcmdlAFRvbyBtYW55IGxpbmtzAE5vIGxvY2tzIGF2YWlsYWJsZQBSZXNvdXJjZSBkZWFkbG9jayB3b3VsZCBvY2N1cgBTdGF0ZSBub3QgcmVjb3ZlcmFibGUAUHJldmlvdXMgb3duZXIgZGllZABPcGVyYXRpb24gY2FuY2VsZWQARnVuY3Rpb24gbm90IGltcGxlbWVudGVkAE5vIG1lc3NhZ2Ugb2YgZGVzaXJlZCB0eXBlAElkZW50aWZpZXIgcmVtb3ZlZABMaW5rIGhhcyBiZWVuIHNldmVyZWQAUHJvdG9jb2wgZXJyb3IAQmFkIG1lc3NhZ2UATm90IGEgc29ja2V0AERlc3RpbmF0aW9uIGFkZHJlc3MgcmVxdWlyZWQATWVzc2FnZSB0b28gbGFyZ2UAUHJvdG9jb2wgd3JvbmcgdHlwZSBmb3Igc29ja2V0AFByb3RvY29sIG5vdCBhdmFpbGFibGUAUHJvdG9jb2wgbm90IHN1cHBvcnRlZABOb3Qgc3VwcG9ydGVkAEFkZHJlc3MgZmFtaWx5IG5vdCBzdXBwb3J0ZWQgYnkgcHJvdG9jb2wAQWRkcmVzcyBub3QgYXZhaWxhYmxlAE5ldHdvcmsgaXMgZG93bgBOZXR3b3JrIHVucmVhY2hhYmxlAENvbm5lY3Rpb24gcmVzZXQgYnkgbmV0d29yawBDb25uZWN0aW9uIGFib3J0ZWQATm8gYnVmZmVyIHNwYWNlIGF2YWlsYWJsZQBTb2NrZXQgaXMgY29ubmVjdGVkAFNvY2tldCBub3QgY29ubmVjdGVkAE9wZXJhdGlvbiBhbHJlYWR5IGluIHByb2dyZXNzAE9wZXJhdGlvbiBpbiBwcm9ncmVzcwBTdGFsZSBmaWxlIGhhbmRsZQBRdW90YSBleGNlZWRlZABNdWx0aWhvcCBhdHRlbXB0ZWQAQ2FwYWJpbGl0aWVzIGluc3VmZmljaWVudA==");
  base64DecodeToExistingUint8Array(bufferView, 67970, "dQJOANYB4gS5BBgBjgXtAhYE8gCXAwEDOAWvAYIBTwMvBB4A1AWiABIDHgPCAd4DCACsBQABZALxAWUFNAKMAs8CLQNMBOMFnwL4BBwFCAWxAksFFQJ4AFICPAPxA+QAwwN9BMwAqgN5BSQCbgFtAyIEqwREAPsBrgCDA2AA5QEHBJQEXgQrAFgBOQGSAMIFmwFDAkYB9gUAAAAAAABPu2EFZ6zdPxgtRFT7Iek/m/aB0gtz7z8YLURU+yH5P+JlLyJ/K3o8B1wUMyamgTy9y/B6iAdwPAdcFDMmppE8GC1EVPsh6T8YLURU+yHpv9IhM3982QJA0iEzf3zZAsA=");
  base64DecodeToExistingUint8Array(bufferView, 68239, "gBgtRFT7IQlAGC1EVPshCcADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAGcRHAM1nwwAJ6NwAWYMqAIt2xACmHJYARK/dABlX0QClPgUABQf/ADN+PwDCMugAmE/eALt9MgAmPcMAHmvvAJ/4XgA1HzoAf/LKAPGHHQB8kCEAaiR8ANVu+gAwLXcAFTtDALUUxgDDGZ0ArcTCACxNQQAMAF0Ahn1GAONxLQCbxpoAM2IAALTSfAC0p5cAN1XVANc+9gCjEBgATXb8AGSdKgBw16sAY3z4AHqwVwAXFecAwElWADvW2QCnhDgAJCPLANaKdwBaVCMAAB+5APEKGwAZzt8AnzH/AGYeagCZV2EArPtHAH5/2AAiZbcAMuiJAOa/YADvxM0AbDYJAF0/1AAW3tcAWDveAN6bkgDSIigAKIboAOJYTQDGyjIACOMWAOB9ywAXwFAA8x2nABjgWwAuEzQAgxJiAINIAQD1jlsArbB/AB7p8gBISkMAEGfTAKrd2ACuX0IAamHOAAoopADTmbQABqbyAFx3fwCjwoMAYTyIAIpzeACvjFoAb9e9AC2mYwD0v8sAjYHvACbBZwBVykUAytk2ACio0gDCYY0AEsl3AAQmFAASRpsAxFnEAMjFRABNspEAABfzANRDrQApSeUA/dUQAAC+/AAelMwAcM7uABM+9QDs8YAAs+fDAMf4KACTBZQAwXE+AC4JswALRfMAiBKcAKsgewAutZ8AR5LCAHsyLwAMVW0AcqeQAGvnHwAxy5YAeRZKAEF54gD034kA6JSXAOLmhACZMZcAiO1rAF9fNgC7/Q4ASJq0AGekbABxckIAjV0yAJ8VuAC85QkAjTElAPd0OQAwBRwADQwBAEsIaAAs7lgAR6qQAHTnAgC91iQA932mAG5IcgCfFu8AjpSmALSR9gDRU1EAzwryACCYMwD1S34AsmNoAN0+XwBAXQMAhYl/AFVSKQA3ZMAAbdgQADJIMgBbTHUATnHUAEVUbgALCcEAKvVpABRm1QAnB50AXQRQALQ72wDqdsUAh/kXAElrfQAdJ7oAlmkpAMbMrACtFFQAkOJqAIjZiQAsclAABKS+AHcHlADzMHAAAPwnAOpxqABmwkkAZOA9AJfdgwCjP5cAQ5T9AA2GjAAxQd4AkjmdAN1wjAAXt+cACN87ABU3KwBcgKAAWoCTABARkgAP6NgAbICvANv/SwA4kA8AWRh2AGKlFQBhy7sAx4m5ABBAvQDS8gQASXUnAOu29gDbIrsAChSqAIkmLwBkg3YACTszAA6UGgBROqoAHaPCAK/trgBcJhIAbcJNAC16nADAVpcAAz+DAAnw9gArQIwAbTGZADm0BwAMIBUA2MNbAPWSxADGrUsATsqlAKc3zQDmqTYAq5KUAN1CaAAZY94AdozvAGiLUgD82zcArqGrAN8VMQAArqEADPvaAGRNZgDtBbcAKWUwAFdWvwBH/zoAavm5AHW+8wAok98Aq4AwAGaM9gAEyxUA+iIGANnkHQA9s6QAVxuPADbNCQBOQukAE76kADMjtQDwqhoAT2WoANLBpQALPw8AW3jNACP5dgB7iwQAiRdyAMamUwBvbuIA7+sAAJtKWADE2rcAqma6AHbPzwDRAh0AsfEtAIyZwQDDrXcAhkjaAPddoADGgPQArPAvAN3smgA/XLwA0N5tAJDHHwAq27YAoyU6AACvmgCtU5MAtlcEACkttABLgH4A2genAHaqDgB7WaEAFhIqANy3LQD65f0Aidv+AIm+/QDkdmwABqn8AD6AcACFbhUA/Yf/ACg+BwBhZzMAKhiGAE296gCz568Aj21uAJVnOQAxv1sAhNdIADDfFgDHLUMAJWE1AMlwzgAwy7gAv2z9AKQAogAFbOQAWt2gACFvRwBiEtIAuVyEAHBhSQBrVuAAmVIBAFBVNwAe1bcAM/HEABNuXwBdMOQAhS6pAB2ywwChMjYACLekAOqx1AAW9yEAj2nkACf/dwAMA4AAjUAtAE/NoAAgpZkAs6LTAC9dCgC0+UIAEdrLAH2+0ACb28EAqxe9AMqigQAIalwALlUXACcAVQB/FPAA4QeGABQLZACWQY0Ah77eANr9KgBrJbYAe4k0AAXz/gC5v54AaGpPAEoqqABPxFoALfi8ANdamAD0x5UADU2NACA6pgCkV18AFD+xAIA4lQDMIAEAcd2GAMnetgC/YPUATWURAAEHawCMsKwAssDQAFFVSAAe+w4AlXLDAKMGOwDAQDUABtx7AOBFzABOKfoA1srIAOjzQQB8ZN4Am2TYANm+MQCkl8MAd1jUAGnjxQDw2hMAujo8AEYYRgBVdV8A0r31AG6SxgCsLl0ADkTtABw+QgBhxIcAKf3pAOfW8wAifMoAb5E1AAjgxQD/140AbmriALD9xgCTCMEAfF10AGutsgDNbp0APnJ7AMYRagD3z6kAKXPfALXJugC3AFEA4rINAHS6JADlfWAAdNiKAA0VLACBGAwAfmaUAAEpFgCfenYA/f2+AFZF7wDZfjYA7NkTAIu6uQDEl/wAMagnAPFuwwCUxTYA2KhWALSotQDPzA4AEoktAG9XNAAsVokAmc7jANYguQBrXqoAPiqcABFfzAD9C0oA4fT7AI47bQDihiwA6dSEAPy0qQDv7tEALjXJAC85YQA4IUQAG9nIAIH8CgD7SmoALxzYAFO0hABOmYwAVCLMACpV3ADAxtYACxmWABpwuABplWQAJlpgAD9S7gB/EQ8A9LURAPzL9QA0vC0ANLzuAOhdzADdXmAAZ46bAJIz7wDJF7gAYVibAOFXvABRg8YA2D4QAN1xSAAtHN0ArxihACEsRgBZ89cA2XqYAJ5UwABPhvoAVgb8AOV5rgCJIjYAOK0iAGeT3ABV6KoAgiY4AMrnmwBRDaQAmTOxAKnXDgBpBUgAZbLwAH+IpwCITJcA+dE2ACGSswB7gkoAmM8hAECf3ADcR1UA4XQ6AGfrQgD+nd8AXtRfAHtnpAC6rHoAVfaiACuIIwBBulUAWW4IACEqhgA5R4MAiePmAOWe1ABJ+0AA/1bpABwPygDFWYoAlPorANPBxQAPxc8A21quAEfFhgCFQ2IAIYY7ACx5lAAQYYcAKkx7AIAsGgBDvxIAiCaQAHg8iQCoxOQA5dt7AMQ6wgAm9OoA92eKAA2SvwBloysAPZOxAL18CwCkUdwAJ91jAGnh3QCalBkAqCmVAGjOKAAJ7bQARJ8gAE6YygBwgmMAfnwjAA+5MgCn9Y4AFFbnACHxCAC1nSoAb35NAKUZUQC1+asAgt/WAJbdYQAWNgIAxDqfAIOioQBy7W0AOY16AIK4qQBrMlwARidbAAA07QDSAHcA/PRVAAFZTQDgcYA=");
  base64DecodeToExistingUint8Array(bufferView, 71043, "QPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNQA4+v5CLuY/MGfHk1fzLj0BAAAAAADgv1swUVVVVdU/kEXr////z78RAfEks5nJP5/IBuV1VcW/AAAAAAAA4L93VVVVVVXVP8v9/////8+/DN2VmZmZyT+nRWdVVVXFvzDeRKMkScI/ZT1CpP//v7/K1ioohHG8P/9osEPrmbm/hdCv94KBtz/NRdF1E1K1v5/e4MPwNPc/AJDmeX/M178f6SxqeBP3PwAADcLub9e/oLX6CGDy9j8A4FET4xPXv32MEx+m0fY/AHgoOFu41r/RtMULSbH2PwB4gJBVXda/ugwvM0eR9j8AABh20ALWvyNCIhifcfY/AJCQhsqo1b/ZHqWZT1L2PwBQA1ZDT9W/xCSPqlYz9j8AQGvDN/bUvxTcnWuzFPY/AFCo/aed1L9MXMZSZPb1PwCoiTmSRdS/TyyRtWfY9T8AuLA59O3Tv96QW8u8uvU/AHCPRM6W0794GtnyYZ31PwCgvRceQNO/h1ZGElaA9T8AgEbv4unSv9Nr586XY/U/AOAwOBuU0r+Tf6fiJUf1PwCI2ozFPtK/g0UGQv8q9T8AkCcp4enRv9+9stsiD/U/APhIK22V0b/X3jRHj/P0PwD4uZpnQdG/QCjez0PY9D8AmO+U0O3Qv8ijeMA+vfQ/ABDbGKWa0L+KJeDDf6L0PwC4Y1LmR9C/NITUJAWI9D8A8IZFIuvPvwstGRvObfQ/ALAXdUpHz79UGDnT2VP0PwAwED1EpM6/WoS0RCc69D8AsOlEDQLOv/v4FUG1IPQ/APB3KaJgzb+x9D7aggf0PwCQlQQBwMy/j/5XXY/u8z8AEIlWKSDMv+lMC6DZ1fM/ABCBjReBy78rwRDAYL3zPwDQ08zJ4sq/uNp1KySl8z8AkBIuQEXKvwLQn80ijfM/APAdaHeoyb8ceoTFW3XzPwAwSGltDMm/4jatSc5d8z8AwEWmIHHIv0DUTZh5RvM/ADAUtI/Wx78ky//OXC/zPwBwYjy4PMe/SQ2hdXcY8z8AYDebmqPGv5A5PjfIAfM/AKC3VDELxr9B+JW7TuvyPwAwJHZ9c8W/0akZAgrV8j8AMMKPe9zEvyr9t6j5vvI/AADSUSxGxL+rGwx6HKnyPwAAg7yKsMO/MLUUYHKT8j8AAElrmRvDv/WhV1f6ffI/AECkkFSHwr+/Ox2bs2jyPwCgefi588G/vfWPg51T8j8AoCwlyGDBvzsIyaq3PvI/ACD3V3/OwL+2QKkrASryPwCg/kncPMC/MkHMlnkV8j8AgEu8vVe/v5v80h0gAfI/AEBAlgg3vr8LSE1J9OzxPwBA+T6YF72/aWWPUvXY8T8AoNhOZ/m7v3x+VxEjxfE/AGAvIHncur/pJst0fLHxPwCAKOfDwLm/thosDAGe8T8AwHKzRqa4v71wtnuwivE/AACsswGNt7+2vO8linfxPwAAOEXxdLa/2jFMNY1k8T8AgIdtDl61v91fJ5C5UfE/AOCh3lxItL9M0jKkDj/xPwCgak3ZM7O/2vkQcoss8T8AYMX4eSCyvzG17CgwGvE/ACBimEYOsb+vNITa+wfxPwAA0mps+q+/s2tOD+718D8AQHdKjdqtv86fKl0G5PA/AACF5Oy8q78hpSxjRNLwPwDAEkCJoam/GpjifKfA8D8AwAIzWIinv9E2xoMvr/A/AIDWZ15xpb85E6CY253wPwCAZUmKXKO/3+dSr6uM8D8AQBVk40mhv/soTi+fe/A/AIDrgsBynr8ZjzWMtWrwPwCAUlLxVZq/LPnspe5Z8D8AgIHPYj2Wv5As0c1JSfA/AACqjPsokr+prfDGxjjwPwAA+SB7MYy/qTJ5E2Uo8D8AAKpdNRmEv0hz6ickGPA/AADswgMSeL+VsRQGBAjwPwAAJHkJBGC/Gvom9x/g7z8AAJCE8+9vP3TqYcIcoe8/AAA9NUHchz8umYGwEGPvPwCAwsSjzpM/za3uPPYl7z8AAIkUwZ+bP+cTkQPI6e4/AAARztiwoT+rsct4gK7uPwDAAdBbiqU/mwydohp07j8AgNhAg1ypP7WZCoOROu4/AIBX72onrT9WmmAJ4AHuPwDAmOWYdbA/mLt35QHK7T8AIA3j9VOyPwORfAvyku0/AAA4i90utD/OXPtmrFztPwDAV4dZBrY/nd5eqiwn7T8AAGo1dtq3P80saz5u8uw/AGAcTkOruT8Ceaeibb7sPwBgDbvHeLs/bQg3bSaL7D8AIOcyE0O9PwRYXb2UWOw/AGDecTEKvz+Mn7sztSbsPwBAkSsVZ8A/P+fs7oP16z8AsJKChUfBP8GW23X9xOs/ADDKzW4mwj8oSoYMHpXrPwBQxabXA8M/LD7vxeJl6z8AEDM8w9/DP4uIyWdIN+s/AIB6aza6xD9KMB0hSwnrPwDw0Sg5k8U/fu/yhejb6j8A8BgkzWrGP6I9YDEdr+o/AJBm7PhAxz+nWNM/5oLqPwDwGvXAFcg/i3MJ70BX6j8AgPZUKenIPydLq5AqLOo/AED4Aja7yT/R8pMToAHqPwAALBzti8o/GzzbJJ/X6T8A0AFcUVvLP5CxxwUlruk/AMC8zGcpzD8vzpfyLoXpPwBgSNU19sw/dUuk7rpc6T8AwEY0vcHNPzhI553GNOk/AODPuAGMzj/mUmcvTw3pPwCQF8AJVc8/ndf/jlLm6D8AuB8SbA7QP3wAzJ/Ov+g/ANCTDrhx0D8Ow77awJnoPwBwhp5r1NA/+xcjqid06D8A0EszhzbRPwias6wAT+g/AEgjZw2Y0T9VPmXoSSroPwCAzOD/+NE/YAL0lQEG6D8AaGPXX1nSPymj4GMl4uc/AKgUCTC50j+ttdx3s77nPwBgQxByGNM/wiWXZ6qb5z8AGOxtJnfTP1cGF/IHeec/ADCv+0/V0z8ME9bbylbnPwDgL+PuMtQ/a7ZPAQAQ5j88W0KRbAJ+PJW0TQMAMOY/QV0ASOq/jTx41JQNAFDmP7el1oanf448rW9OBwBw5j9MJVRr6vxhPK4P3/7/j+Y//Q5ZTCd+fLy8xWMHALDmPwHa3EhowYq89sFcHgDQ5j8Rk0mdHD+DPD72Bev/7+Y/Uy3iGgSAfryAl4YOABDnP1J5CXFm/3s8Euln/P8v5z8kh70m4gCMPGoRgd//T+c/0gHxbpECbryQnGcPAHDnP3ScVM1x/Ge8Nch++v+P5z+DBPWewb6BPObCIP7/r+c/ZWTMKRd+cLwAyT/t/8/nPxyLewhygIC8dhom6f/v5z+u+Z1tKMCNPOijnAQAEOg/M0zlUdJ/iTyPLJMXADDoP4HzMLbp/oq8nHMzBgBQ6D+8NWVrv7+JPMaJQiAAcOg/dXsR82W/i7wEefXr/4/oP1fLPaJuAIm83wS8IgCw6D8KS+A43wB9vIobDOX/z+g/BZ//RnEAiLxDjpH8/+/oPzhwetB7gYM8x1/6HgAQ6T8DtN92kT6JPLl7RhMAMOk/dgKYS06AfzxvB+7m/0/pPy5i/9nwfo+80RI83v9v6T+6OCaWqoJwvA2KRfT/j+k/76hkkRuAh7w+Lpjd/6/pPzeTWorgQIe8ZvtJ7f/P6T8A4JvBCM4/PFGc8SAA8Ok/CluIJ6o/irwGsEURABDqP1baWJlI/3Q8+va7BwAw6j8YbSuKq76MPHkdlxAAUOo/MHl43cr+iDxILvUdAHDqP9ur2D12QY+8UjNZHACQ6j8SdsKEAr+OvEs+TyoAsOo/Xz//PAT9abzRHq7X/8/qP7RwkBLnPoK8eARR7v/v6j+j3g7gPgZqPFsNZdv/D+s/uQofOMgGWjxXyqr+/y/rPx08I3QeAXm83LqV2f9P6z+fKoZoEP95vJxlniQAcOs/Pk+G0EX/ijxAFof5/4/rP/nDwpZ3/nw8T8sE0v+v6z/EK/LuJ/9jvEVcQdL/z+s/Ieo77rf/bLzfCWP4/+/rP1wLLpcDQYG8U3a14f8P7D8ZareUZMGLPONX+vH/L+w/7cYwje/+ZLwk5L/c/0/sP3VH7LxoP4S897lU7f9v7D/s4FPwo36EPNWPmev/j+w/8ZL5jQaDczyaISUhALDsPwQOGGSO/Wi8nEaU3f/P7D9y6sccvn6OPHbE/er/7+w//oifrTm+jjwr+JoWABDtP3FauaiRfXU8HfcPDQAw7T/ax3BpkMGJPMQPeer/T+0/DP5YxTcOWLzlh9wuAHDtP0QPwU3WgH+8qoLcIQCQ7T9cXP2Uj3x0vIMCa9j/r+0/fmEhxR1/jDw5R2wpANDtP1Ox/7KeAYg89ZBE5f/v7T+JzFLG0gBuPJT2q83/D+4/0mktIECDf7zdyFLb/y/uP2QIG8rBAHs87xZC8v9P7j9Rq5SwqP9yPBFeiuj/b+4/Wb7vsXP2V7wN/54RAJDuPwHIC16NgIS8RBel3/+v7j+1IEPVBgB4PKF/EhoA0O4/klxWYPgCULzEvLoHAPDuPxHmNV1EQIW8Ao169f8P7z8Fke85MftPvMeK5R4AMO8/VRFz8qyBijyUNIL1/0/vP0PH19RBP4o8a0yp/P9v7z91eJgc9AJivEHE+eH/j+8/S+d39NF9dzx+4+DS/6/vPzGjfJoZAW+8nuR3HADQ7z+xrM5L7oFxPDHD4Pf/7+8/WodwATcFbrxuYGX0/w/wP9oKHEmtfoq8WHqG8/8v8D/gsvzDaX+XvBcN/P3/T/A/W5TLNP6/lzyCTc0DAHDwP8tW5MCDAII86Mvy+f+P8D8adTe+3/9tvGXaDAEAsPA/6ybmrn8/kbw406QBANDwP/efSHn6fYA8/f3a+v/v8D/Aa9ZwBQR3vJb9ugsAEPE/YgtthNSAjjxd9OX6/y/xP+82/WT6v5082ZrVDQBQ8T+uUBJwdwCaPJpVIQ8AcPE/7t7j4vn9jTwmVCf8/4/xP3NyO9wwAJE8WTw9EgCw8T+IAQOAeX+ZPLeeKfj/z/E/Z4yfqzL5ZbwA1Ir0/+/xP+tbp52/f5M8pIaLDAAQ8j8iW/2Ra4CfPANDhQMAMPI/M7+f68L/kzyE9rz//0/yP3IuLn7nAXY82SEp9f9v8j9hDH92u/x/PDw6kxQAkPI/K0ECPMoCcrwTY1UUALDyPwIf8jOCgJK8O1L+6//P8j/y3E84fv+IvJatuAsA8PI/xUEwUFH/hbyv4nr7/w/zP50oXohxAIG8f1+s/v8v8z8Vt7c/Xf+RvFZnpgwAUPM/vYKLIoJ/lTwh9/sRAHDzP8zVDcS6AIA8uS9Z+f+P8z9Rp7ItnT+UvELS3QQAsPM/4Th2cGt/hTxXybL1/8/zPzESvxA6Ano8GLSw6v/v8z+wUrFmbX+YPPSvMhUAEPQ/JIUZXzf4Zzwpi0cXADD0P0NR3HLmAYM8Y7SV5/9P9D9aibK4af+JPOB1BOj/b/Q/VPLCm7HAlbznwW/v/4/0P3IqOvIJQJs8BKe+5f+v9D9FfQ2/t/+UvN4nEBcA0PQ/PWrccWTAmbziPvAPAPD0PxxThQuJf5c80UvcEgAQ9T82pGZxZQRgPHonBRYAMPU/CTIjzs6/lrxMcNvs/0/1P9ehBQVyAom8qVRf7/9v9T8SZMkO5r+bPBIQ5hcAkPU/kO+vgcV+iDySPskDALD1P8AMvwoIQZ+8vBlJHQDQ9T8pRyX7KoGYvIl6uOf/7/U/BGntgLd+lLz+gitlRxVnQAAAAAAAADhDAAD6/kIudr86O568mvcMvb39/////98/PFRVVVVVxT+RKxfPVVWlPxfQpGcREYE/AAAAAAAAyELvOfr+Qi7mPyTEgv+9v84/tfQM1whrrD/MUEbSq7KDP4Q6Tpvg11U/");
  base64DecodeToExistingUint8Array(bufferView, 75470, "8D9uv4gaTzubPDUz+6k99u8/XdzYnBNgcbxhgHc+muzvP9FmhxB6XpC8hX9u6BXj7z8T9mc1UtKMPHSFFdOw2e8/+o75I4DOi7ze9t0pa9DvP2HI5mFO92A8yJt1GEXH7z+Z0zNb5KOQPIPzxso+vu8/bXuDXaaalzwPiflsWLXvP/zv/ZIatY4890dyK5Ks7z/RnC9wPb4+PKLR0zLso+8/C26QiTQDarwb0/6vZpvvPw69LypSVpW8UVsS0AGT7z9V6k6M74BQvMwxbMC9iu8/FvTVuSPJkbzgLamumoLvP69VXOnj04A8UY6lyJh67z9Ik6XqFRuAvHtRfTy4cu8/PTLeVfAfj7zqjYw4+WrvP79TEz+MiYs8dctv61tj7z8m6xF2nNmWvNRcBITgW+8/YC86PvfsmjyquWgxh1TvP504hsuC54+8Hdn8IlBN7z+Nw6ZEQW+KPNaMYog7Ru8/fQTksAV6gDyW3H2RST/vP5SoqOP9jpY8OGJ1bno47z99SHTyGF6HPD+msk/OMe8/8ucfmCtHgDzdfOJlRSvvP14IcT97uJa8gWP14d8k7z8xqwlt4feCPOHeH/WdHu8/+r9vGpshPbyQ2drQfxjvP7QKDHKCN4s8CwPkpoUS7z+Py86JkhRuPFYvPqmvDO8/tquwTXVNgzwVtzEK/gbvP0x0rOIBQoY8MdhM/HAB7z9K+NNdOd2PPP8WZLII/O4/BFuOO4Cjhrzxn5JfxfbuP2hQS8ztSpK8y6k6N6fx7j+OLVEb+AeZvGbYBW2u7O4/0jaUPujRcbz3n+U02+fuPxUbzrMZGZm85agTwy3j7j9tTCqnSJ+FPCI0Ekym3u4/imkoemASk7wcgKwERdruP1uJF0iPp1i8Ki73IQrW7j8bmklnmyx8vJeoUNn10e4/EazCYO1jQzwtiWFgCM7uP+9kBjsJZpY8VwAd7UHK7j95A6Ha4cxuPNA8wbWixu4/MBIPP47/kzze09fwKsPuP7CvervOkHY8Jyo21dq/7j934FTrvR2TPA3d/ZmyvO4/jqNxADSUj7ynLJ12srnuP0mjk9zM3oe8QmbPotq27j9fOA+9xt54vIJPnVYrtO4/9lx77EYShrwPkl3KpLHuP47X/RgFNZM82ie1Nkev7j8Fm4ovt5h7PP3Hl9QSre4/CVQc4uFjkDwpVEjdB6vuP+rGGVCFxzQ8t0ZZiiap7j81wGQr5jKUPEghrRVvp+4/n3aZYUrkjLwJ3Ha54aXuP6hN7zvFM4y8hVU6sH6k7j+u6SuJeFOEvCDDzDRGo+4/WFhWeN3Ok7wlIlWCOKLuP2QZfoCqEFc8c6lM1FWh7j8oIl6/77OTvM07f2aeoO4/grk0h60Sary/2gt1EqDuP+6pbbjvZ2O8LxplPLKf7j9RiOBUPdyAvISUUfl9n+4/zz5afmQfeLx0X+zodZ/uP7B9i8BK7oa8dIGlSJqf7j+K5lUeMhmGvMlnQlbrn+4/09QJXsuckDw/Xd5PaaDuPx2lTbncMnu8hwHrcxSh7j9rwGdU/eyUPDLBMAHtoe4/VWzWq+HrZTxiTs8286LuP0LPsy/FoYi8Eho+VCek7j80NzvxtmmTvBPOTJmJpe4/Hv8ZOoRegLytxyNGGqfuP25XcthQ1JS87ZJEm9mo7j8Aig5bZ62QPJlmitnHqu4/tOrwwS+3jTzboCpC5azuP//nxZxgtmW8jES1FjKv7j9EX/NZg/Z7PDZ3FZmuse4/gz0epx8Jk7zG/5ELW7TuPykebIu4qV285cXNsDe37j9ZuZB8+SNsvA9SyMtEuu4/qvn0IkNDkrxQTt6fgr3uP0uOZtdsyoW8ugfKcPHA7j8nzpEr/K9xPJDwo4KRxO4/u3MK4TXSbTwjI+MZY8juP2MiYiIExYe8ZeVde2bM7j/VMeLjhhyLPDMtSuyb0O4/Fbu809G7kbxdJT6yA9XuP9Ix7pwxzJA8WLMwE57Z7j+zWnNuhGmEPL/9eVVr3u4/tJ2Ol83fgrx689O/a+PuP4czy5J3Gow8rdNamZ/o7j/62dFKj3uQvGa2jSkH7u4/uq7cVtnDVbz7FU+4ovPuP0D2pj0OpJC8OlnljXL57j80k6049NZovEde+/J2/+4/NYpYa+LukbxKBqEwsAXvP83dXwrX/3Q80sFLkB4M7z+smJL6+72RvAke11vCEu8/swyvMK5uczycUoXdmxnvP5T9n1wy4448etD/X6sg7z+sWQnRj+CEPEvRVy7xJ+8/ZxpOOK/NYzy15waUbS/vP2gZkmwsa2c8aZDv3CA37z/StcyDGIqAvPrDXVULP+8/b/r/P12tj7x8iQdKLUfvP0mpdTiuDZC88okNCIdP7z+nBz2mhaN0PIek+9wYWO8/DyJAIJ6RgryYg8kW42DvP6ySwdVQWo48hTLbA+Zp7z9LawGsWTqEPGC0AfMhc+8/Hz60ByHVgrxfm3szl3zvP8kNRzu5Kom8KaH1FEaG7z/TiDpgBLZ0PPY/i+cukO8/cXKdUezFgzyDTMf7UZrvP/CR048S94+82pCkoq+k7z99dCPimK6NvPFnji1Ir+8/CCCqQbzDjjwnWmHuG7rvPzLrqcOUK4Q8l7prNyvF7z/uhdExqWSKPEBFblt20O8/7eM75Lo3jrwUvpyt/dvvP53NkU07iXc82JCegcHn7z+JzGBBwQVTPPFxjyvC8+8/ADj6/kIu5j8wZ8eTV/MuPQAAAAAAAOC/YFVVVVVV5b8GAAAAAADgP05VWZmZmek/eqQpVVVV5b/pRUibW0nyv8M/JosrAPA/AAAAAACg9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77593, "yLnygizWv4BWNygktPo8AAAAAACA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77625, "CFi/vdHVvyD34NgIpRy9AAAAAABg9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77657, "WEUXd3bVv21QttWkYiO9AAAAAABA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77689, "+C2HrRrVv9VnsJ7khOa8AAAAAAAg9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77721, "eHeVX77Uv+A+KZNpGwS9AAAAAAAA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 77753, "YBzCi2HUv8yETEgv2BM9AAAAAADg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77785, "qIaGMATUvzoLgu3zQtw8AAAAAADA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77817, "SGlVTKbTv2CUUYbGsSA9AAAAAACg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77849, "gJia3UfTv5KAxdRNWSU9AAAAAACA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77881, "IOG64ujSv9grt5keeyY9AAAAAABg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77913, "iN4TWonSvz+wz7YUyhU9AAAAAABg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77945, "iN4TWonSvz+wz7YUyhU9AAAAAABA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 77977, "eM/7QSnSv3baUygkWha9AAAAAAAg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 78009, "mGnBmMjRvwRU52i8rx+9AAAAAAAA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 78041, "qKurXGfRv/CogjPGHx89AAAAAADg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78073, "SK75iwXRv2ZaBf3EqCa9AAAAAADA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78105, "kHPiJKPQvw4D9H7uawy9AAAAAACg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78137, "0LSUJUDQv38t9J64NvC8AAAAAACg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78169, "0LSUJUDQv38t9J64NvC8AAAAAACA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78201, "QF5tGLnPv4c8masqVw09AAAAAABg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78233, "YNzLrfDOvySvhpy3Jis9AAAAAABA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78265, "8CpuByfOvxD/P1RPLxe9AAAAAAAg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78297, "wE9rIVzNvxtoyruRuiE9AAAAAAAA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78329, "oJrH94/MvzSEn2hPeSc9AAAAAAAA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 78361, "oJrH94/MvzSEn2hPeSc9AAAAAADg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78393, "kC10hsLLv4+3izGwThk9AAAAAADA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78425, "wIBOyfPKv2aQzT9jTro8AAAAAACg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78457, "sOIfvCPKv+rBRtxkjCW9AAAAAACg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78489, "sOIfvCPKv+rBRtxkjCW9AAAAAACA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78521, "UPScWlLJv+PUwQTZ0Sq9AAAAAABg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78553, "0CBloH/Ivwn623+/vSs9AAAAAABA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78585, "4BACiavHv1hKU3KQ2ys9AAAAAABA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78617, "4BACiavHv1hKU3KQ2ys9AAAAAAAg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78649, "0BnnD9bGv2bisqNq5BC9AAAAAAAA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78681, "kKdwMP/FvzlQEJ9Dnh69AAAAAAAA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 78713, "kKdwMP/FvzlQEJ9Dnh69AAAAAADg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78745, "sKHj5SbFv49bB5CL3iC9AAAAAADA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78777, "gMtsK03Evzx4NWHBDBc9AAAAAADA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78809, "gMtsK03Evzx4NWHBDBc9AAAAAACg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78841, "kB4g/HHDvzpUJ02GePE8AAAAAACA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78873, "8B/4UpXCvwjEcRcwjSS9AAAAAABg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78905, "YC/VKrfBv5ajERikgC69AAAAAABg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78937, "YC/VKrfBv5ajERikgC69AAAAAABA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 78969, "kNB8ftfAv/Rb6IiWaQo9AAAAAABA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 79001, "kNB8ftfAv/Rb6IiWaQo9AAAAAAAg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 79033, "4Nsxkey/v/Izo1xUdSW9AAAAAAAA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 79066, "K24HJ76/PADwKiw0Kj0AAAAAAADyPw==");
  base64DecodeToExistingUint8Array(bufferView, 79098, "K24HJ76/PADwKiw0Kj0AAAAAAODxPw==");
  base64DecodeToExistingUint8Array(bufferView, 79129, "wFuPVF68vwa+X1hXDB29AAAAAADA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79161, "4Eo6bZK6v8iqW+g1OSU9AAAAAADA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79193, "4Eo6bZK6v8iqW+g1OSU9AAAAAACg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79225, "oDHWRcO4v2hWL00pfBM9AAAAAACg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79257, "oDHWRcO4v2hWL00pfBM9AAAAAACA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79289, "YOWK0vC2v9pzM8k3lya9AAAAAABg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79321, "IAY/Bxu1v1dexmFbAh89AAAAAABg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79353, "IAY/Bxu1v1dexmFbAh89AAAAAABA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79385, "4BuW10Gzv98T+czaXiw9AAAAAABA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79417, "4BuW10Gzv98T+czaXiw9AAAAAAAg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79449, "gKPuNmWxvwmjj3ZefBQ9AAAAAAAA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79481, "gBHAMAqvv5GONoOeWS09AAAAAAAA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 79513, "gBHAMAqvv5GONoOeWS09AAAAAADg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79545, "gBlx3UKrv0xw1uV6ghw9AAAAAADg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79577, "gBlx3UKrv0xw1uV6ghw9AAAAAADA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79609, "wDL2WHSnv+6h8jRG/Cy9AAAAAADA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79641, "wDL2WHSnv+6h8jRG/Cy9AAAAAACg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79673, "wP65h56jv6r+JvW3AvU8AAAAAACg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79705, "wP65h56jv6r+JvW3AvU8AAAAAACA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79738, "eA6bgp+/5Al+fCaAKb0AAAAAAIDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79770, "eA6bgp+/5Al+fCaAKb0AAAAAAGDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79801, "gNUHG7mXvzmm+pNUjSi9AAAAAABA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 79834, "/LCowI+/nKbT9nwe37wAAAAAAEDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79866, "/LCowI+/nKbT9nwe37wAAAAAACDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79898, "EGsq4H+/5EDaDT/iGb0AAAAAACDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79930, "EGsq4H+/5EDaDT/iGb0AAAAAAADwPw==");
  base64DecodeToExistingUint8Array(bufferView, 79982, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 80013, "wO8/");
  base64DecodeToExistingUint8Array(bufferView, 80026, "iXUVEIA/6CudmWvHEL0AAAAAAIDvPw==");
  base64DecodeToExistingUint8Array(bufferView, 80057, "gJNYViCQP9L34gZb3CO9AAAAAABA7z8=");
  base64DecodeToExistingUint8Array(bufferView, 80090, "ySglSZg/NAxaMrqgKr0AAAAAAADvPw==");
  base64DecodeToExistingUint8Array(bufferView, 80121, "QOeJXUGgP1PX8VzAEQE9AAAAAADA7j8=");
  base64DecodeToExistingUint8Array(bufferView, 80154, "LtSuZqQ/KP29dXMWLL0AAAAAAIDuPw==");
  base64DecodeToExistingUint8Array(bufferView, 80185, "wJ8UqpSoP30mWtCVeRm9AAAAAABA7j8=");
  base64DecodeToExistingUint8Array(bufferView, 80217, "wN3Nc8usPwco2EfyaBq9AAAAAAAg7j8=");
  base64DecodeToExistingUint8Array(bufferView, 80249, "wAbAMequP3s7yU8+EQ69AAAAAADg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 80281, "YEbRO5exP5ueDVZdMiW9AAAAAACg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 80313, "4NGn9b2zP9dO26VeyCw9AAAAAABg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 80345, "oJdNWum1Px4dXTwGaSy9AAAAAABA7T8=");
  base64DecodeToExistingUint8Array(bufferView, 80377, "wOoK0wC3PzLtnamNHuw8AAAAAAAA7T8=");
  base64DecodeToExistingUint8Array(bufferView, 80409, "QFldXjO5P9pHvTpcESM9AAAAAADA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 80441, "YK2NyGq7P+Vo9yuAkBO9AAAAAACg7D8=");
  base64DecodeToExistingUint8Array(bufferView, 80473, "QLwBWIi8P9OsWsbRRiY9AAAAAABg7D8=");
  base64DecodeToExistingUint8Array(bufferView, 80505, "IAqDOce+P+BF5q9owC29AAAAAABA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 80537, "4Ns5kei/P/0KoU/WNCW9AAAAAAAA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 80569, "4CeCjhfBP/IHLc547yE9AAAAAADg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 80601, "8CN+K6rBPzSZOESOpyw9AAAAAACg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 80633, "gIYMYdHCP6G0gctsnQM9AAAAAACA6z8=");
  base64DecodeToExistingUint8Array(bufferView, 80665, "kBWw/GXDP4lySyOoL8Y8AAAAAABA6z8=");
  base64DecodeToExistingUint8Array(bufferView, 80697, "sDODPZHEP3i2/VR5gyU9AAAAAAAg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 80729, "sKHk5SfFP8d9aeXoMyY9AAAAAADg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 80761, "EIy+TlfGP3guPCyLzxk9AAAAAADA6j8=");
  base64DecodeToExistingUint8Array(bufferView, 80793, "cHWLEvDGP+EhnOWNESW9AAAAAACg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 80825, "UESFjYnHPwVDkXAQZhy9AAAAAABg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 80858, "Oeuvvsg/0SzpqlQ9B70AAAAAAEDqPw==");
  base64DecodeToExistingUint8Array(bufferView, 80890, "99xaWsk/b/+gWCjyBz0AAAAAAADqPw==");
  base64DecodeToExistingUint8Array(bufferView, 80921, "4Io87ZPKP2khVlBDcii9AAAAAADg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 80953, "0FtX2DHLP6rhrE6NNQy9AAAAAADA6T8=");
  base64DecodeToExistingUint8Array(bufferView, 80985, "4Ds4h9DLP7YSVFnESy29AAAAAACg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 81017, "EPDG+2/MP9IrlsVy7PG8AAAAAABg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 81049, "kNSwPbHNPzWwFfcq/yq9AAAAAABA6T8=");
  base64DecodeToExistingUint8Array(bufferView, 81081, "EOf/DlPOPzD0QWAnEsI8AAAAAAAg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 81114, "3eSt9c4/EY67ZRUhyrwAAAAAAADpPw==");
  base64DecodeToExistingUint8Array(bufferView, 81145, "sLNsHJnPPzDfDMrsyxs9AAAAAADA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81177, "WE1gOHHQP5FO7RbbnPg8AAAAAACg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81209, "YGFnLcTQP+nqPBaLGCc9AAAAAACA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81241, "6CeCjhfRPxzwpWMOISy9AAAAAABg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81273, "+KzLXGvRP4EWpffNmis9AAAAAABA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81305, "aFpjmb/RP7e9R1Htpiw9AAAAAAAg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 81337, "uA5tRRTSP+q6Rrrehwo9AAAAAADg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81369, "kNx88L7SP/QEUEr6nCo9AAAAAADA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81401, "YNPh8RTTP7g8IdN64ii9AAAAAACg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81433, "EL52Z2vTP8h38bDNbhE9AAAAAACA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81465, "MDN3UsLTP1y9BrZUOxg9AAAAAABg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81497, "6NUjtBnUP53gkOw25Ag9AAAAAABA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81529, "yHHCjXHUP3XWZwnOJy+9AAAAAAAg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81561, "MBee4MnUP6TYChuJIC69AAAAAAAA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 81593, "oDgHriLVP1nHZIFwvi49AAAAAADg5j8=");
  base64DecodeToExistingUint8Array(bufferView, 81625, "0MhT93vVP+9AXe7trR89AAAAAADA5j8=");
  base64DecodeToExistingUint8Array(bufferView, 81657, "YFnfvdXVP9xlpAgqCwq9");
  base64DecodeToExistingUint8Array(bufferView, 81672, "BQ==");
  base64DecodeToExistingUint8Array(bufferView, 81684, "Ag==");
  base64DecodeToExistingUint8Array(bufferView, 81704, "AwAAAAQAAABkQQ8=");
  base64DecodeToExistingUint8Array(bufferView, 81728, "Ag==");
  base64DecodeToExistingUint8Array(bufferView, 81744, "/////w==");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);

  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }

  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }

  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }

  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }

  function wasm2js_memory_fill(dest, value, size) {
    dest = dest >>> 0;
    size = size >>> 0;
    if (dest + size > bufferView.length) throw "trap: invalid memory.fill";
    bufferView.fill(value, dest, dest + size);
  }

  function wasm2js_memory_copy(dest, source, size) {
    // TODO: traps on invalid things
    bufferView.copyWithin(dest, source, source + size);
  }

function asmFunc(env) {
 var buffer = new ArrayBuffer(4194304);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var abort = env.abort;
 var nan = NaN;
 var infinity = Infinity;
 var fimport$0 = env.fd_close;
 var fimport$2 = env.fd_write;
 var fimport$3 = env.random_get;
 var legalimport$fimport$1 = env.fd_seek;
 var global$0 = 65536;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0() {
  var $0_1 = 0, $1 = 0, $2_1 = 0, $3 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $2_1 = fimport$3($0_1 + 12 | 0, 4) | 0;
  HEAP32[250079] = $2_1 & 65535 ? 1526170572 : HEAP32[$0_1 + 12 >> 2];
  global$0 = $0_1 + 16 | 0;
  $3 = $5(32);
  HEAP32[$3 + 8 >> 2] = 82084;
  $2_1 = $3;
  HEAP32[$2_1 >> 2] = 0;
  HEAP32[$2_1 + 4 >> 2] = 0;
  $1 = 1;
  HEAP32[$2_1 + 16 >> 2] = 1;
  HEAP32[20521] = $2_1;
  HEAP32[20520] = $2_1;
  HEAP8[$2_1 + 12 | 0] = 1;
  HEAP32[20522] = 1;
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP32[$2_1 + 28 >> 2] = 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        while (1) {
         label$7 : {
          label$9 : {
           if (($1 | 0) >= 3) {
            $0_1 = HEAP32[$2_1 >> 2];
            if ($0_1) {
             break label$9
            }
            $1 = $2_1;
            break label$6;
           }
           if (($1 | 0) == 2) {
            HEAP32[$2_1 + 24 >> 2] = 0;
            HEAP32[$2_1 + 28 >> 2] = 0;
            break label$5;
           }
           $0_1 = HEAP32[$2_1 + 4 >> 2];
           if (!$0_1) {
            break label$7
           }
          }
          $1 = HEAP32[$0_1 + 16 >> 2];
          $2_1 = $0_1;
          continue;
         }
         break;
        };
        $1 = $2_1 + 4 | 0;
       }
       $0_1 = $5(32);
       HEAP32[$0_1 >> 2] = 0;
       HEAP32[$0_1 + 4 >> 2] = 0;
       HEAP32[$1 >> 2] = $0_1;
       HEAP32[$0_1 + 24 >> 2] = 0;
       HEAP32[$0_1 + 28 >> 2] = 0;
       HEAP32[$0_1 + 16 >> 2] = 2;
       HEAP32[$0_1 + 8 >> 2] = $2_1;
       $1 = HEAP32[$3 >> 2];
       if ($1) {
        HEAP32[20520] = $1
       }
       $9(HEAP32[20521], $0_1);
       HEAP32[$0_1 + 24 >> 2] = 0;
       HEAP32[$0_1 + 28 >> 2] = 0;
       HEAP32[20522] = HEAP32[20522] + 1;
       $3 = HEAP32[20521];
       if ($3) {
        break label$5
       }
       $2_1 = 82084;
       $0_1 = 82084;
       break label$4;
      }
      $1 = $3;
      while (1) {
       $0_1 = $1;
       $1 = HEAP32[$0_1 + 16 >> 2];
       if (($1 | 0) >= 4) {
        $2_1 = $0_1;
        $1 = HEAP32[$0_1 >> 2];
        if ($1) {
         continue
        }
        break label$4;
       }
       if (($1 | 0) == 3) {
        HEAP32[$0_1 + 24 >> 2] = 0;
        HEAP32[$0_1 + 28 >> 2] = 1076101120;
        break label$3;
       }
       $1 = HEAP32[$0_1 + 4 >> 2];
       if ($1) {
        continue
       }
       break;
      };
      $2_1 = $0_1 + 4 | 0;
     }
     $1 = $5(32);
     HEAP32[$1 >> 2] = 0;
     HEAP32[$1 + 4 >> 2] = 0;
     HEAP32[$2_1 >> 2] = $1;
     HEAP32[$1 + 24 >> 2] = 0;
     HEAP32[$1 + 28 >> 2] = 0;
     HEAP32[$1 + 16 >> 2] = 3;
     HEAP32[$1 + 8 >> 2] = $0_1;
     $0_1 = HEAP32[HEAP32[20520] >> 2];
     if ($0_1) {
      HEAP32[20520] = $0_1
     }
     $9(HEAP32[20521], $1);
     HEAP32[$1 + 24 >> 2] = 0;
     HEAP32[$1 + 28 >> 2] = 1076101120;
     HEAP32[20522] = HEAP32[20522] + 1;
     $3 = HEAP32[20521];
     if ($3) {
      break label$3
     }
     $2_1 = 82084;
     $0_1 = 82084;
     break label$2;
    }
    $1 = $3;
    while (1) {
     $0_1 = $1;
     $1 = HEAP32[$0_1 + 16 >> 2];
     if (($1 | 0) >= 5) {
      $2_1 = $0_1;
      $1 = HEAP32[$0_1 >> 2];
      if ($1) {
       continue
      }
      break label$2;
     }
     if (($1 | 0) == 4) {
      $1 = $0_1;
      break label$1;
     }
     $1 = HEAP32[$0_1 + 4 >> 2];
     if ($1) {
      continue
     }
     break;
    };
    $2_1 = $0_1 + 4 | 0;
   }
   $1 = $5(32);
   HEAP32[$1 >> 2] = 0;
   HEAP32[$1 + 4 >> 2] = 0;
   HEAP32[$2_1 >> 2] = $1;
   HEAP32[$1 + 24 >> 2] = 0;
   HEAP32[$1 + 28 >> 2] = 0;
   HEAP32[$1 + 16 >> 2] = 4;
   HEAP32[$1 + 8 >> 2] = $0_1;
   $0_1 = HEAP32[HEAP32[20520] >> 2];
   if ($0_1) {
    HEAP32[20520] = $0_1
   }
   $9(HEAP32[20521], $1);
   HEAP32[20522] = HEAP32[20522] + 1;
   $3 = HEAP32[20521];
  }
  HEAP32[$1 + 24 >> 2] = 0;
  HEAP32[$1 + 28 >> 2] = 1076756480;
  label$21 : {
   label$22 : {
    if (!$3) {
     $1 = 82084;
     $0_1 = 82084;
     break label$22;
    }
    while (1) {
     $0_1 = $3;
     $1 = HEAP32[$0_1 + 16 >> 2];
     if (($1 | 0) >= 6) {
      $1 = $0_1;
      $3 = HEAP32[$0_1 >> 2];
      if ($3) {
       continue
      }
      break label$22;
     }
     if (($1 | 0) == 5) {
      $2_1 = $0_1;
      break label$21;
     }
     $3 = HEAP32[$0_1 + 4 >> 2];
     if ($3) {
      continue
     }
     break;
    };
    $1 = $0_1 + 4 | 0;
   }
   $2_1 = $5(32);
   HEAP32[$2_1 >> 2] = 0;
   HEAP32[$2_1 + 4 >> 2] = 0;
   HEAP32[$1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 28 >> 2] = 0;
   HEAP32[$2_1 + 16 >> 2] = 5;
   HEAP32[$2_1 + 8 >> 2] = $0_1;
   $0_1 = HEAP32[HEAP32[20520] >> 2];
   if ($0_1) {
    HEAP32[20520] = $0_1
   }
   $9(HEAP32[20521], $2_1);
   HEAP32[20522] = HEAP32[20522] + 1;
  }
  HEAP32[20524] = 0;
  HEAP32[20525] = 1079574528;
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP32[$2_1 + 28 >> 2] = 1077149696;
  label$10 : {
   if (HEAPU8[81816]) {
    break label$10
   }
   $0_1 = HEAP32[20452];
   if (!$0_1) {
    HEAP32[20452] = 81820;
    $0_1 = 81820;
   }
   $2_1 = HEAP32[20453];
   if (($2_1 | 0) == 32) {
    $0_1 = __wasm_i64_mul(260, 0, 1);
    $2_1 = i64toi32_i32$HIGH_BITS;
    label$102 : {
     if (1) {
      break label$102
     }
     $0_1 = $2_1 ? -1 : $0_1;
    }
    $2_1 = $34($0_1);
    label$31 : {
     if (!$2_1) {
      break label$31
     }
     if (!(HEAPU8[$2_1 - 4 | 0] & 3)) {
      break label$31
     }
     if (!$0_1) {
      break label$31
     }
     wasm2js_memory_fill($2_1, 0, $0_1);
    }
    $0_1 = $2_1;
    if (!$0_1) {
     break label$10
    }
    HEAP32[$0_1 >> 2] = HEAP32[20452];
    HEAP32[20452] = $0_1;
    $2_1 = 0;
   }
   HEAP32[20453] = $2_1 + 1;
   $0_1 = ($2_1 << 2) + $0_1 | 0;
   HEAP32[$0_1 + 132 >> 2] = 0;
   HEAP32[$0_1 + 4 >> 2] = 1;
  }
 }

 function $2() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = 65565;
  $10(65698, $0_1);
  abort();
 }

 function $4($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0;
  label$1 : {
   $3 = HEAP32[$0_1 + 8 >> 2];
   $4_1 = HEAP32[$3 + 4 >> 2];
   $5_1 = $4_1 + 1 | 0;
   if ($5_1 >>> 0 < 536870912) {
    $8 = HEAP32[$0_1 + 4 >> 2];
    $1 = HEAP32[$3 + 8 >> 2];
    $2_1 = $1 << 1;
    $1 = $1 >>> 0 < 268435455 ? ($2_1 >>> 0 > $5_1 >>> 0 ? $2_1 : $5_1) : 536870911;
    if ($1) {
     if ($1 >>> 0 >= 536870912) {
      break label$1
     }
     $2_1 = $5($1 << 3);
    } else {
     $2_1 = 0
    }
    $6 = $4_1 << 3;
    $7 = $2_1 + $6 | 0;
    HEAPF64[$7 >> 3] = HEAPF64[$8 >> 3];
    $4_1 = HEAP32[$3 >> 2];
    if ($6) {
     wasm2js_memory_copy($2_1, $4_1, $6)
    }
    HEAP32[$3 + 8 >> 2] = $1;
    HEAP32[$3 + 4 >> 2] = $5_1;
    HEAP32[$3 >> 2] = $2_1;
    if ($4_1) {
     $36($4_1)
    }
    HEAP32[HEAP32[$0_1 >> 2] >> 2] = $7 + 8;
    return;
   }
   $2();
   abort();
  }
  $10(65580, 0);
  abort();
 }

 function $5($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0;
  $0_1 = $34($0_1 >>> 0 > 1 ? $0_1 : 1);
  if (!$0_1) {
   $0_1 = global$0 - 16 | 0;
   global$0 = $0_1;
   $38(65764, 11, 1);
   HEAP32[$0_1 + 12 >> 2] = 0;
   $33(65636, 0);
   $2_1 = global$0 - 16 | 0;
   global$0 = $2_1;
   label$1 : {
    label$2 : {
     $3 = HEAP32[20436];
     if (($3 | 0) == 10) {
      $0_1 = HEAP32[20422];
      break label$2;
     }
     $0_1 = HEAP32[20423];
     if (($0_1 | 0) == HEAP32[20422]) {
      break label$2
     }
     HEAP32[20423] = $0_1 + 1;
     HEAP8[$0_1 | 0] = 10;
     break label$1;
    }
    HEAP8[$2_1 + 15 | 0] = 10;
    label$4 : {
     if ($0_1) {
      $1 = HEAP32[20423];
      break label$4;
     }
     $0_1 = HEAP32[20434];
     HEAP32[20434] = $0_1 - 1 | $0_1;
     $0_1 = HEAP32[20418];
     if ($0_1 & 8) {
      HEAP32[20418] = $0_1 | 32;
      break label$1;
     }
     HEAP32[20419] = 0;
     HEAP32[20420] = 0;
     $1 = HEAP32[20428];
     HEAP32[20424] = $1;
     HEAP32[20423] = $1;
     $0_1 = HEAP32[20429] + $1 | 0;
     HEAP32[20422] = $0_1;
    }
    label$7 : {
     if (($0_1 | 0) == ($1 | 0)) {
      break label$7
     }
     if (($3 | 0) == 10) {
      break label$7
     }
     HEAP32[20423] = $1 + 1;
     HEAP8[$1 | 0] = 10;
     break label$1;
    }
    if ((FUNCTION_TABLE[HEAP32[20426]](81672, $2_1 + 15 | 0, 1) | 0) != 1) {
     break label$1
    }
   }
   global$0 = $2_1 + 16 | 0;
   abort();
  }
  return $0_1;
 }

 function $9($0_1, $1) {
  var $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = ($0_1 | 0) == ($1 | 0);
  HEAP8[$1 + 12 | 0] = $2_1;
  label$1 : {
   if ($2_1) {
    break label$1
   }
   while (1) {
    $3 = HEAP32[$1 + 8 >> 2];
    if (HEAPU8[$3 + 12 | 0]) {
     break label$1
    }
    label$3 : {
     $2_1 = HEAP32[$3 + 8 >> 2];
     $4_1 = HEAP32[$2_1 >> 2];
     label$4 : {
      if (($3 | 0) == ($4_1 | 0)) {
       label$6 : {
        $5_1 = HEAP32[$2_1 + 4 >> 2];
        if (!$5_1) {
         break label$6
        }
        if (HEAPU8[$5_1 + 12 | 0]) {
         break label$6
        }
        HEAP8[$3 + 12 | 0] = 1;
        HEAP8[$2_1 + 12 | 0] = ($0_1 | 0) == ($2_1 | 0);
        HEAP8[$5_1 + 12 | 0] = 1;
        break label$4;
       }
       label$7 : {
        if (($1 | 0) == HEAP32[$3 >> 2]) {
         $1 = $3;
         break label$7;
        }
        $1 = HEAP32[$3 + 4 >> 2];
        $4_1 = HEAP32[$1 >> 2];
        HEAP32[$3 + 4 >> 2] = $4_1;
        label$9 : {
         if (!$4_1) {
          HEAP32[$1 + 8 >> 2] = $2_1;
          HEAP32[$2_1 >> 2] = $1;
          break label$9;
         }
         HEAP32[$4_1 + 8 >> 2] = $3;
         $2_1 = HEAP32[$3 + 8 >> 2];
         HEAP32[$1 + 8 >> 2] = $2_1;
         if (($3 | 0) == HEAP32[$2_1 >> 2]) {
          HEAP32[$2_1 >> 2] = $1;
          break label$9;
         }
         HEAP32[$2_1 + 4 >> 2] = $1;
        }
        HEAP32[$3 + 8 >> 2] = $1;
        HEAP32[$1 >> 2] = $3;
        $2_1 = HEAP32[$1 + 8 >> 2];
        $4_1 = HEAP32[$2_1 >> 2];
       }
       HEAP8[$1 + 12 | 0] = 1;
       HEAP8[$2_1 + 12 | 0] = 0;
       $3 = HEAP32[$4_1 + 4 >> 2];
       HEAP32[$2_1 >> 2] = $3;
       if ($3) {
        HEAP32[$3 + 8 >> 2] = $2_1
       }
       $3 = HEAP32[$2_1 + 8 >> 2];
       HEAP32[$4_1 + 8 >> 2] = $3;
       label$13 : {
        if (($2_1 | 0) == HEAP32[$3 >> 2]) {
         HEAP32[$3 >> 2] = $4_1;
         break label$13;
        }
        HEAP32[$3 + 4 >> 2] = $4_1;
       }
       HEAP32[$2_1 + 8 >> 2] = $4_1;
       HEAP32[$4_1 + 4 >> 2] = $2_1;
       return;
      }
      if (!$4_1) {
       break label$3
      }
      if (HEAPU8[$4_1 + 12 | 0]) {
       break label$3
      }
      HEAP8[$3 + 12 | 0] = 1;
      HEAP8[$2_1 + 12 | 0] = ($0_1 | 0) == ($2_1 | 0);
      HEAP8[$4_1 + 12 | 0] = 1;
     }
     $1 = $2_1;
     if (($0_1 | 0) != ($2_1 | 0)) {
      continue
     }
     break label$1;
    }
    break;
   };
   $4_1 = HEAP32[$3 >> 2];
   label$15 : {
    if (($1 | 0) != ($4_1 | 0)) {
     $4_1 = $3;
     break label$15;
    }
    $1 = HEAP32[$4_1 + 4 >> 2];
    HEAP32[$3 >> 2] = $1;
    if ($1) {
     HEAP32[$1 + 8 >> 2] = $3;
     $2_1 = HEAP32[$3 + 8 >> 2];
    }
    HEAP32[$4_1 + 8 >> 2] = $2_1;
    label$18 : {
     if (($3 | 0) == HEAP32[$2_1 >> 2]) {
      HEAP32[$2_1 >> 2] = $4_1;
      break label$18;
     }
     HEAP32[$2_1 + 4 >> 2] = $4_1;
    }
    HEAP32[$3 + 8 >> 2] = $4_1;
    HEAP32[$4_1 + 4 >> 2] = $3;
    $2_1 = HEAP32[$4_1 + 8 >> 2];
   }
   HEAP8[$4_1 + 12 | 0] = 1;
   HEAP8[$2_1 + 12 | 0] = 0;
   $3 = HEAP32[$2_1 + 4 >> 2];
   $4_1 = HEAP32[$3 >> 2];
   HEAP32[$2_1 + 4 >> 2] = $4_1;
   if ($4_1) {
    HEAP32[$4_1 + 8 >> 2] = $2_1
   }
   $4_1 = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$3 + 8 >> 2] = $4_1;
   label$21 : {
    if (($2_1 | 0) == HEAP32[$4_1 >> 2]) {
     HEAP32[$4_1 >> 2] = $3;
     break label$21;
    }
    HEAP32[$4_1 + 4 >> 2] = $3;
   }
   HEAP32[$2_1 + 8 >> 2] = $3;
   HEAP32[$3 >> 2] = $2_1;
  }
 }

 function $10($0_1, $1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1;
  $33($0_1, $1);
  abort();
 }

 function $11($0_1) {
  var $1 = 0;
  if ($0_1) {
   while (1) {
    $11(HEAP32[$0_1 >> 2]);
    $1 = HEAP32[$0_1 + 4 >> 2];
    $36($0_1);
    $0_1 = $1;
    if ($0_1) {
     continue
    }
    break;
   }
  }
 }

 function $12($0_1, $1, $2_1, $3, $4_1, $5_1) {
  var $6 = 0, $7 = 0.0, $8 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0;
  $12_1 = .2998 / $0_1;
  $6 = $4_1 - 1 | 0;
  $8 = HEAPF64[($6 << 3) + 82112 >> 3];
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      if ($6 >>> 0 >= 2) {
       $9_1 = $4_1 - 2 | 0;
       $11_1 = $3 * 500.0;
       $0_1 = -1797693134862315708145274.0e284;
       $6 = 8;
       while (1) {
        $3 = HEAPF64[$6 + 82112 >> 3];
        $3 = ($11_1 * $3 * ($8 - $3) + HEAPF64[$5_1 + $6 >> 3] - $1) / $3;
        $0_1 = $0_1 < $3 ? $3 : $0_1;
        $6 = $6 + 8 | 0;
        $9_1 = $9_1 - 1 | 0;
        if ($9_1) {
         continue
        }
        break;
       };
       $10_1 = $2_1 - $1;
       if ($10_1 / $8 > $0_1) {
        break label$4
       }
       $9_1 = $4_1 - 2 | 0;
       $3 = -1797693134862315708145274.0e284;
       $6 = 8;
       while (1) {
        $7 = HEAPF64[$6 + 82112 >> 3];
        $13_1 = $11_1 * $7;
        $7 = $8 - $7;
        $7 = ($13_1 * $7 + HEAPF64[$5_1 + $6 >> 3] - $2_1) / $7;
        $3 = $3 < $7 ? $7 : $3;
        $6 = $6 + 8 | 0;
        $9_1 = $9_1 - 1 | 0;
        if ($9_1) {
         continue
        }
        break;
       };
       break label$3;
      }
      $0_1 = -1797693134862315708145274.0e284;
      $3 = -1797693134862315708145274.0e284;
      $10_1 = $2_1 - $1;
      if (!($10_1 / $8 > -1797693134862315708145274.0e284)) {
       break label$3
      }
      $0_1 = 0.0;
      break label$1;
     }
     $9_1 = $4_1 - 2 | 0;
     $10_1 = $8 * .002;
     $3 = -1797693134862315708145274.0e284;
     $6 = 8;
     while (1) {
      $0_1 = HEAPF64[$6 + 82112 >> 3];
      $7 = $8 - $0_1;
      $0_1 = ($11_1 * $0_1 * $7 + HEAPF64[$5_1 + $6 >> 3] - ($1 * $7 + $2_1 * $0_1) / $8) * Math_sqrt($10_1 / ($12_1 * $0_1 * $7));
      $3 = $0_1 > $3 ? $0_1 : $3;
      $6 = $6 + 8 | 0;
      $9_1 = $9_1 - 1 | 0;
      if ($9_1) {
       continue
      }
      break;
     };
     break label$2;
    }
    $3 = ($3 * $8 + $10_1) / ($0_1 + $3);
    $7 = $0_1 * $3 + $1;
    $0_1 = $8 - $3;
    $3 = ($7 - ($1 * $0_1 + $2_1 * $3) / $8) * Math_sqrt($8 * .002 / ($12_1 * $3 * $0_1));
   }
   $0_1 = 0.0;
   if ($3 <= -.78) {
    break label$1
   }
   $0_1 = $3 + -.1;
   $0_1 = $13($3 + Math_sqrt($0_1 * $0_1 + 1.0) + -.1) * 20.0 + 6.9;
  }
  return (1.0 - $14($0_1 / -6.0)) * ($8 * .02 + 10.0) + $0_1;
 }

 function $13($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0.0, $6 = 0, $7 = 0.0, $8 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $1 = wasm2js_scratch_load_i32(1) | 0;
  label$1 : {
   label$2 : {
    label$3 : {
     $6 = wasm2js_scratch_load_i32(0) | 0;
     $2_1 = $1;
     $4_1 = 1048575;
     if (!($6 >>> 0 > 4294967295 & ($1 | 0) >= ($4_1 | 0) | ($4_1 | 0) < ($1 | 0))) {
      if ($0_1 == 0.0) {
       return -infinity
      }
      $1 = -1;
      $3 = $2_1;
      if (($1 | 0) <= ($3 | 0) & 0 | ($3 | 0) > ($1 | 0)) {
       break label$3
      }
      return ($0_1 - $0_1) / 0.0;
     }
     $3 = 2146435071;
     if (($2_1 | 0) == ($3 | 0) & 0 | $3 >>> 0 < $2_1 >>> 0) {
      break label$1
     }
     $10_1 = -1023;
     $4_1 = $2_1;
     $1 = $6;
     $3 = 32;
     $2_1 = $3 & 31;
     if (($3 & 63) >>> 0 >= 32) {
      $3 = 0;
      $1 = $4_1 >>> $2_1 | 0;
     } else {
      $3 = $4_1 >>> $2_1 | 0;
      $1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1 >>> $2_1;
     }
     if (!(($1 | 0) == 1072693248 & !$3)) {
      break label$2
     }
     $1 = 1072693248;
     if ($6) {
      break label$2
     }
     return 0.0;
    }
    wasm2js_scratch_store_f64(+($0_1 * 18014398509481984.0));
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $6 = wasm2js_scratch_load_i32(0) | 0;
    $3 = $6;
    $10_1 = -1077;
    $1 = 32;
    $2_1 = $1 & 31;
    if (($1 & 63) >>> 0 >= 32) {
     $1 = $4_1 >>> $2_1 | 0
    } else {
     $1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $3 >>> $2_1
    }
   }
   $4_1 = $1;
   $4_1 = $4_1 + 614242 | 0;
   $11_1 = +(($4_1 >>> 20 | 0) + $10_1 | 0);
   $5_1 = $11_1 * .30102999566361177;
   $3 = 0;
   $4_1 = ($4_1 & 1048575) + 1072079006 | 0;
   $1 = 32;
   $2_1 = $1 & 31;
   if (($1 & 63) >>> 0 >= 32) {
    $3 = $4_1 << $2_1;
    $1 = 0;
   } else {
    $3 = (1 << $2_1) - 1 & $4_1 >>> 32 - $2_1 | $3 << $2_1;
    $1 = $4_1 << $2_1;
   }
   wasm2js_scratch_store_i32(0, $1 | $6);
   wasm2js_scratch_store_i32(1, $3 | 0);
   $0_1 = +wasm2js_scratch_load_f64() + -1.0;
   $8 = $0_1 * ($0_1 * .5);
   wasm2js_scratch_store_f64(+($0_1 - $8));
   $3 = wasm2js_scratch_load_i32(1) | 0;
   $2_1 = wasm2js_scratch_load_i32(0) & 0;
   wasm2js_scratch_store_i32(0, $2_1 | 0);
   wasm2js_scratch_store_i32(1, $3 | 0);
   $9_1 = +wasm2js_scratch_load_f64();
   $7 = $9_1 * .4342944818781689;
   $12_1 = $5_1 + $7;
   $13_1 = $7 + ($5_1 - $12_1);
   $5_1 = $0_1 / ($0_1 + 2.0);
   $14_1 = $5_1;
   $7 = $5_1 * $5_1;
   $5_1 = $7 * $7;
   $0_1 = $14_1 * ($8 + ($5_1 * ($5_1 * ($5_1 * .15313837699209373 + .22222198432149784) + .3999999999940942) + $7 * ($5_1 * ($5_1 * ($5_1 * .14798198605116586 + .1818357216161805) + .2857142874366239) + .6666666666666735))) + ($0_1 - $9_1 - $8);
   $0_1 = $12_1 + ($13_1 + ($0_1 * .4342944818781689 + ($11_1 * 3.694239077158931e-13 + ($0_1 + $9_1) * 2.5082946711645275e-11)));
  }
  return $0_1;
 }

 function $14($0_1) {
  var $1 = 0.0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0.0, $6 = 0.0, $7 = 0, $8 = 0, $9_1 = 0;
  wasm2js_scratch_store_f64(+$0_1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  label$1 : {
   $3 = $2_1 >>> 20 & 2047;
   if ($3 - 969 >>> 0 < 63) {
    $7 = $3;
    break label$1;
   }
   if ($3 >>> 0 < 969) {
    return 1.0
   }
   if ($3 >>> 0 < 1033) {
    break label$1
   }
   if (!(($4_1 | 0) != 0 | ($2_1 | 0) != -1048576)) {
    return 0.0
   }
   if (($3 | 0) == 2047) {
    return $0_1 + 1.0
   }
   return ($2_1 | 0) >= 0 ? infinity : 0.0;
  }
  $5_1 = $0_1 * 184.6649652337873 + 6755399441055744.0;
  $1 = $5_1 + -6755399441055744.0;
  $0_1 = $1 * -1.2864023111638346e-14 + ($1 * -.005415212348111709 + $0_1);
  $1 = $0_1 * $0_1;
  $6 = $1 * $1 * ($0_1 * .008333335853059549 + .0416666808410674);
  $1 = $1 * ($0_1 * .16666666666665886 + .49999999999996786);
  wasm2js_scratch_store_f64(+$5_1);
  wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $3 = $4_1 << 4 & 2032;
  $0_1 = $6 + ($1 + (HEAPF64[$3 + 75456 >> 3] + $0_1));
  $8 = HEAP32[$3 + 75468 >> 2];
  $2_1 = $4_1 << 13;
  $3 = 0 + HEAP32[$3 + 75464 >> 2] | 0;
  $2_1 = $2_1 + $8 | 0;
  $2_1 = $3 >>> 0 < $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  if (!$7) {
   __inlined_func$61 : {
    if (!($4_1 & -2147483648)) {
     $2_1 = $2_1 - 1058013184 | 0;
     wasm2js_scratch_store_i32(0, $3 | 0);
     wasm2js_scratch_store_i32(1, $2_1 | 0);
     $1 = +wasm2js_scratch_load_f64();
     $0_1 = ($1 * $0_1 + $1) * 5486124068793688683255936.0e279;
     break __inlined_func$61;
    }
    $2_1 = $2_1 + 1071644672 | 0;
    wasm2js_scratch_store_i32(0, $3 | 0);
    wasm2js_scratch_store_i32(1, $2_1 | 0);
    $1 = +wasm2js_scratch_load_f64();
    $5_1 = $1 * $0_1;
    $0_1 = $5_1 + $1;
    if ($0_1 < 1.0) {
     $6 = $0_1 + 1.0;
     $0_1 = $6 + ($5_1 + ($1 - $0_1) + ($0_1 + (1.0 - $6))) + -1.0;
    }
    $0_1 = $0_1 * 2.2250738585072014e-308;
   }
   return $0_1;
  }
  wasm2js_scratch_store_i32(0, $3 | 0);
  wasm2js_scratch_store_i32(1, $2_1 | 0);
  $1 = +wasm2js_scratch_load_f64();
  return $1 * $0_1 + $1;
 }

 function $15($0_1, $1, $2_1, $3, $4_1, $5_1, $6, $7) {
  var $8 = 0.0, $9_1 = 0.0, $10_1 = 0.0;
  $8 = $16($0_1 * $3, -.3333333333333333);
  $9_1 = $4_1 + -1.0;
  $5_1 = $5_1 * 18.0 / $0_1;
  $5_1 = $5_1 * $5_1;
  $9_1 = $16($9_1 * $9_1 + $5_1, -.25);
  $10_1 = $16($0_1 / ($3 * $3), .3333333333333333);
  $5_1 = Math_sqrt($4_1 * $4_1 + $5_1);
  $4_1 = $9_1 * ($8 * .036);
  $5_1 = $1 ? $5_1 * $4_1 : $4_1;
  $4_1 = $5_1 * $5_1;
  $8 = $4_1 * $4_1;
  $4_1 = ($8 * .67 + ($4_1 * 1.6 + 1.0)) / ($8 * 1.53 + ($4_1 * 4.5 + 1.0));
  $2_1 = $2_1 * ($10_1 * ($4_1 * 21.88));
  $8 = $13($2_1);
  if ($2_1 >= 1.6) {
   $2_1 = $2_1 * -17.6 + ($8 * 10.0 + 11.0)
  } else {
   $2_1 = $8 * -20.0 + $16($2_1, 1.425) * -5.6488
  }
  $0_1 = $16($0_1 * $0_1 / $3, .3333333333333333) * ($4_1 * .9575);
  $7 = $7 * $0_1;
  $0_1 = $4_1 * ($6 * $0_1);
  label$3 : {
   if ($0_1 > 2.0) {
    $0_1 = $0_1 + -1.1;
    $3 = Math_sqrt($0_1) * 17.6 + $13($0_1) * -5.0 + -8.0;
    break label$3;
   }
   $3 = $13($0_1 * ($0_1 * .1) * $0_1 + $0_1) * 20.0;
  }
  $0_1 = $4_1 * $7;
  label$5 : {
   if ($0_1 > 2.0) {
    $0_1 = $0_1 + -1.1;
    $4_1 = Math_sqrt($0_1) * 17.6 + $13($0_1) * -5.0 + -8.0;
    break label$5;
   }
   $4_1 = $13($0_1 * ($0_1 * .1) * $0_1 + $0_1) * 20.0;
  }
  $2_1 = -$2_1;
  $0_1 = $13($5_1) * 20.0 + 2.0;
  return $2_1 - ($0_1 > $3 ? $0_1 : $3) - ($0_1 > $4_1 ? $0_1 : $4_1);
 }

 function $16($0_1, $1) {
  var $2_1 = 0.0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0, $18 = 0.0, $19_1 = 0.0, $20 = 0.0, $21_1 = 0.0, $22_1 = 0.0;
  wasm2js_scratch_store_f64(+$1);
  $10_1 = wasm2js_scratch_load_i32(1) | 0;
  $11_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = $10_1;
  $17_1 = $5_1 >>> 20 & 2047;
  $14_1 = $17_1 - 1086 | 0;
  wasm2js_scratch_store_f64(+$0_1);
  $6 = wasm2js_scratch_load_i32(1) | 0;
  $3 = wasm2js_scratch_load_i32(0) | 0;
  $4_1 = $6;
  $9_1 = $4_1 >>> 20 | 0;
  label$1 : {
   label$2 : {
    if ($14_1 >>> 0 > 4294967167 & $9_1 - 2047 >>> 0 >= 4294965250) {
     break label$2
    }
    $10_1 = $5_1 << 1 | $11_1 >>> 31;
    $6 = $11_1 << 1;
    $8 = $6 - 1 | 0;
    $12_1 = $10_1;
    $7 = $12_1 - 1 | 0;
    $7 = ($8 | 0) != -1 ? $7 + 1 | 0 : $7;
    if (!(($7 | 0) == -2097153 & ($8 | 0) != -1 | $7 >>> 0 < 4292870143)) {
     $2_1 = 1.0;
     if (!$3 & ($4_1 | 0) == 1072693248) {
      break label$1
     }
     if (!($6 | $12_1)) {
      break label$1
     }
     $10_1 = $4_1 << 1 | $3 >>> 31;
     $3 = $3 << 1;
     $4_1 = $10_1;
     if (!(!(($4_1 | 0) == -2097152 & ($3 | 0) != 0 | $4_1 >>> 0 > 4292870144) & (!$6 & ($12_1 | 0) == -2097152 | $12_1 >>> 0 < 4292870144))) {
      return $0_1 + $1
     }
     if (!$3 & ($4_1 | 0) == 2145386496) {
      break label$1
     }
     return ($5_1 | 0) < 0 ^ $4_1 >>> 0 < 2145386496 ? 0.0 : $1 * $1;
    }
    $10_1 = $4_1 << 1 | $3 >>> 31;
    $6 = $3 << 1;
    $8 = $10_1 - 1 | 0;
    $6 = $6 - 1 | 0;
    $8 = ($6 | 0) != -1 ? $8 + 1 | 0 : $8;
    if (!(($8 | 0) == -2097153 & ($6 | 0) != -1 | $8 >>> 0 < 4292870143)) {
     $2_1 = $0_1 * $0_1;
     if (($4_1 | 0) < 0) {
      $2_1 = ($62($11_1, $5_1) | 0) == 1 ? -$2_1 : $2_1
     }
     if (($5_1 | 0) >= 0) {
      break label$1
     }
     return 1.0 / $2_1;
    }
    $12_1 = 0;
    if (($4_1 | 0) < 0) {
     $12_1 = $62($11_1, $5_1);
     if (!$12_1) {
      $0_1 = $0_1 - $0_1;
      return $0_1 / $0_1;
     }
     $12_1 = ($12_1 | 0) == 1 ? 262144 : 0;
     $9_1 = $9_1 & 2047;
     wasm2js_scratch_store_f64(+$0_1);
     $8 = wasm2js_scratch_load_i32(1) | 0;
     $3 = wasm2js_scratch_load_i32(0) | 0;
     $4_1 = $8 & 2147483647;
    }
    if ($14_1 >>> 0 <= 4294967167) {
     $2_1 = 1.0;
     if (!$3 & ($4_1 | 0) == 1072693248) {
      break label$1
     }
     if ($17_1 >>> 0 < 958) {
      break label$1
     }
     return (($4_1 | 0) == 1072693248 & ($3 | 0) != 0 | $4_1 >>> 0 > 1072693248) ^ ($5_1 | 0) < 0 ? infinity : 0.0;
    }
    if ($9_1) {
     break label$2
    }
    wasm2js_scratch_store_f64(+($0_1 * 4503599627370496.0));
    $10_1 = wasm2js_scratch_load_i32(1) | 0;
    $3 = wasm2js_scratch_load_i32(0) | 0;
    $4_1 = ($10_1 & 2147483647) - 54525952 | 0;
   }
   wasm2js_scratch_store_i32(0, $11_1 & -134217728);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $18 = +wasm2js_scratch_load_f64();
   $7 = $4_1 - 1072076117 | 0;
   $5_1 = $3 >>> 0 < 0 ? $7 + 1 | 0 : $7;
   $10_1 = $5_1 & -1048576;
   $7 = $3;
   $8 = 0;
   $3 = $3 - $8 | 0;
   $6 = $4_1 - (($7 >>> 0 < $8 >>> 0) + $10_1 | 0) | 0;
   $4_1 = $6;
   $10_1 = $3 - -2147483648 | 0;
   $6 = $10_1 >>> 0 < 2147483648 ? $4_1 + 1 | 0 : $4_1;
   wasm2js_scratch_store_i32(0, 0);
   wasm2js_scratch_store_i32(1, $6 | 0);
   $2_1 = +wasm2js_scratch_load_f64();
   $14_1 = ($5_1 >>> 13 & 127) << 5;
   $16_1 = HEAPF64[$14_1 + 77576 >> 3];
   $0_1 = $2_1 * $16_1 + -1.0;
   $15_1 = $0_1 * -.5;
   $13_1 = $0_1 * $15_1;
   $19_1 = +($5_1 >> 20 >>> 0) + +($5_1 >> 31) * 4294967296.0;
   $20 = $19_1 * .6931471805598903 + HEAPF64[$14_1 + 77592 >> 3];
   wasm2js_scratch_store_i32(0, $3 | 0);
   wasm2js_scratch_store_i32(1, $4_1 | 0);
   $21_1 = $16_1 * (+wasm2js_scratch_load_f64() - $2_1);
   $0_1 = $0_1 + $21_1;
   $2_1 = $20 + $0_1;
   $16_1 = $13_1 + $2_1;
   $22_1 = $13_1 + ($2_1 - $16_1);
   $13_1 = $0_1 * -.5;
   $15_1 = $22_1 + ($21_1 * ($15_1 + $13_1) + ($19_1 * 5.497923018708371e-14 + HEAPF64[$14_1 + 77600 >> 3] + ($0_1 + ($20 - $2_1))));
   $2_1 = $0_1 * $13_1;
   $13_1 = $15_1 + $0_1 * $2_1 * ($2_1 * ($2_1 * ($0_1 * 1.0000415263675542 + -1.142909628459501) + ($0_1 * -.6666666663487739 + .7999999995323976)) + ($0_1 * .5000000000000007 + -.6666666666666679));
   $0_1 = $16_1 + $13_1;
   wasm2js_scratch_store_f64(+$0_1);
   $9_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_store_i32(0, wasm2js_scratch_load_i32(0) & -134217728);
   wasm2js_scratch_store_i32(1, $9_1 | 0);
   $2_1 = +wasm2js_scratch_load_f64();
   $15_1 = $18 * $2_1;
   wasm2js_scratch_store_f64(+$15_1);
   $6 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_load_i32(0) | 0;
   label$12 : {
    $4_1 = $6;
    $14_1 = $4_1 >>> 20 & 2047;
    if ($14_1 - 969 >>> 0 < 63) {
     break label$12
    }
    if ($14_1 >>> 0 <= 968) {
     return $12_1 ? -1.0 : 1.0
    }
    $9_1 = $14_1 >>> 0 < 1033;
    $14_1 = 0;
    if ($9_1) {
     break label$12
    }
    if (($4_1 | 0) < 0) {
     return $12_1 ? -0.0 : 0.0
    }
    return $12_1 ? -infinity : infinity;
   }
   $1 = ($1 - $18) * $2_1 + $1 * ($13_1 + ($16_1 - $0_1) + ($0_1 - $2_1));
   $2_1 = $15_1 * 184.6649652337873 + 6755399441055744.0;
   $0_1 = $2_1 + -6755399441055744.0;
   $0_1 = $1 + ($0_1 * -1.2864023111638346e-14 + ($0_1 * -.005415212348111709 + $15_1));
   $1 = $0_1 * $0_1;
   $13_1 = $1 * $1 * ($0_1 * .008333335853059549 + .0416666808410674);
   wasm2js_scratch_store_f64(+$2_1);
   wasm2js_scratch_load_i32(1) | 0;
   $1 = $1 * ($0_1 * .16666666666665886 + .49999999999996786);
   $3 = wasm2js_scratch_load_i32(0) | 0;
   $9_1 = $3 << 4 & 2032;
   $0_1 = $13_1 + ($1 + (HEAPF64[$9_1 + 75456 >> 3] + $0_1));
   $8 = $9_1;
   $11_1 = HEAP32[$8 + 75464 >> 2];
   $5_1 = HEAP32[$8 + 75468 >> 2];
   $7 = $3 + $12_1 | 0;
   $7 = $5_1 + ($7 << 13) | 0;
   $9_1 = 0;
   $6 = $11_1 + $9_1 | 0;
   $7 = $6 >>> 0 < $9_1 >>> 0 ? $7 + 1 | 0 : $7;
   $11_1 = $6;
   $5_1 = $7;
   if (!$14_1) {
    __inlined_func$63 : {
     if (!($3 & -2147483648)) {
      $5_1 = $5_1 - 1058013184 | 0;
      wasm2js_scratch_store_i32(0, $11_1 | 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $1 = +wasm2js_scratch_load_f64();
      $0_1 = ($1 * $0_1 + $1) * 5486124068793688683255936.0e279;
      break __inlined_func$63;
     }
     $5_1 = $5_1 + 1071644672 | 0;
     wasm2js_scratch_store_i32(0, $11_1 | 0);
     wasm2js_scratch_store_i32(1, $5_1 | 0);
     $1 = +wasm2js_scratch_load_f64();
     $15_1 = $1 * $0_1;
     $0_1 = $15_1 + $1;
     if (Math_abs($0_1) < 1.0) {
      $11_1 = $5_1 & -2147483648;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $11_1 | 0);
      $16_1 = +wasm2js_scratch_load_f64();
      $2_1 = $0_1 < 0.0 ? -1.0 : 1.0;
      $13_1 = $0_1 + $2_1;
      $0_1 = $13_1 + ($15_1 + ($1 - $0_1) + ($0_1 + ($2_1 - $13_1))) - $2_1;
      $0_1 = $0_1 == 0.0 ? $16_1 : $0_1;
     }
     $0_1 = $0_1 * 2.2250738585072014e-308;
    }
    return $0_1;
   }
   wasm2js_scratch_store_i32(0, $11_1 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $1 = +wasm2js_scratch_load_f64();
   $2_1 = $1 * $0_1 + $1;
  }
  return $2_1;
 }

 function $17($0_1, $1, $2_1, $3, $4_1, $5_1, $6, $7, $8, $9_1, $10_1) {
  var $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0;
  label$1 : {
   label$2 : {
    if (!$6) {
     $16_1 = $12($0_1, $1, $2_1, $5_1, 0, $7);
     $1 = $1 - $9_1;
     $2_1 = $2_1 - $10_1;
     $17_1 = $12($0_1, $1, $2_1, $5_1, 0, 0);
     $5_1 = HEAPF64[10263];
     break label$2;
    }
    if ($6 >>> 0 >= 536870912) {
     break label$1
    }
    $14_1 = $6 << 3;
    $15_1 = $5($14_1);
    if ($14_1) {
     wasm2js_memory_fill($15_1, 0, $14_1)
    }
    $16_1 = $12($0_1, $1, $2_1, $5_1, $6, $7);
    $1 = $1 - $9_1;
    $2_1 = $2_1 - $10_1;
    $17_1 = $12($0_1, $1, $2_1, $5_1, $6, $15_1);
    $5_1 = HEAPF64[$14_1 + 82104 >> 3];
    $36($15_1);
   }
   label$5 : {
    if ($5_1 >= Math_sqrt($4_1 + $4_1) * (Math_sqrt($1 * .001) + Math_sqrt($2_1 * .001))) {
     $9_1 = 0.0;
     if ($8 != 1.0) {
      $9_1 = $15($0_1, $3, $5_1, $4_1, 22.0, .003, $1, $2_1)
     }
     if ($8 != 0.0) {
      $0_1 = $15($0_1, $3, $5_1, $4_1, 80.0, 5.0, $1, $2_1)
     } else {
      $0_1 = 0.0
     }
     $9_1 = $8 * $0_1 + (1.0 - $8) * $9_1;
     break label$5;
    }
    $9_1 = 0.0;
    $11_1 = $1 + $2_1;
    $13_1 = $5_1 * ($5_1 * 250.0) / ($4_1 * $11_1);
    $10_1 = $13_1 + 1.0;
    $13_1 = $13_1 * 3.0;
    $12_1 = Math_sqrt($10_1 / $13_1);
    $18 = $12_1 + $12_1;
    $10_1 = ($1 - $2_1) / $11_1 * 3.0 * .5 * Math_sqrt($13_1 / ($10_1 * ($10_1 * $10_1)));
    wasm2js_scratch_store_f64(+$10_1);
    $6 = wasm2js_scratch_load_i32(1) | 0;
    $14_1 = wasm2js_scratch_load_i32(0) | 0;
    $7 = $6 & 2147483647;
    __inlined_func$18 : {
     if ($7 >>> 0 >= 1072693248) {
      $12_1 = ($6 | 0) >= 0 ? 0.0 : 3.141592653589793;
      if (!($14_1 | $7 - 1072693248)) {
       break __inlined_func$18
      }
      $12_1 = 0.0 / ($10_1 - $10_1);
      break __inlined_func$18;
     }
     label$3 : {
      if ($7 >>> 0 <= 1071644671) {
       $12_1 = 1.5707963267948966;
       if ($7 >>> 0 < 1012924417) {
        break label$3
       }
       $11_1 = $10_1 * $10_1;
       $12_1 = 6.123233995736766e-17 - $10_1 * ($11_1 * ($11_1 * ($11_1 * ($11_1 * ($11_1 * ($11_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($11_1 * ($11_1 * ($11_1 * ($11_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0)) - $10_1 + 1.5707963267948966;
       break __inlined_func$18;
      }
      if (($6 | 0) < 0) {
       $10_1 = ($10_1 + 1.0) * .5;
       $11_1 = Math_sqrt($10_1);
       $10_1 = 1.5707963267948966 - ($11_1 + ($11_1 * ($10_1 * ($10_1 * ($10_1 * ($10_1 * ($10_1 * ($10_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($10_1 * ($10_1 * ($10_1 * ($10_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0)) + -6.123233995736766e-17));
       $12_1 = $10_1 + $10_1;
       break __inlined_func$18;
      }
      $10_1 = (1.0 - $10_1) * .5;
      $13_1 = Math_sqrt($10_1);
      $11_1 = $10_1 * ($10_1 * ($10_1 * ($10_1 * ($10_1 * ($10_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($10_1 * ($10_1 * ($10_1 * ($10_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0) * $13_1;
      wasm2js_scratch_store_f64(+$13_1);
      $7 = wasm2js_scratch_load_i32(1) | 0;
      $14_1 = wasm2js_scratch_load_i32(0) & 0;
      $6 = $7;
      wasm2js_scratch_store_i32(0, $14_1 | 0);
      wasm2js_scratch_store_i32(1, $6 | 0);
      $12_1 = $11_1;
      $11_1 = +wasm2js_scratch_load_f64();
      $10_1 = $12_1 + ($10_1 - $11_1 * $11_1) / ($13_1 + $11_1) + $11_1;
      $12_1 = $10_1 + $10_1;
     }
    }
    $10_1 = $5_1 * ($18 * $19($12_1 * .3333333333333333 + 1.0471975511965976) + 1.0) * .5;
    $11_1 = $5_1 - $10_1;
    $13_1 = (($1 - $10_1 * ($10_1 * 500.0) / $4_1) * $11_1 + $10_1 * ($2_1 - $11_1 * ($11_1 * 500.0) / $4_1)) / $5_1;
    $11_1 = Math_sqrt(.2998 / $0_1 * ($10_1 * $11_1) / $5_1) * 17.456;
    if ($13_1 > $11_1) {
     break label$5
    }
    $4_1 = $5_1 / (Math_sqrt($1) + Math_sqrt($2_1));
    $9_1 = $4_1 * ($4_1 * 500.0);
    $4_1 = 0.0;
    $10_1 = 0.0;
    if ($8 != 1.0) {
     $10_1 = $15($0_1, $3, $5_1, $9_1, 22.0, .003, $1, $2_1)
    }
    if ($8 != 0.0) {
     $4_1 = $15($0_1, $3, $5_1, $9_1, 80.0, 5.0, $1, $2_1)
    }
    $9_1 = 0.0;
    $5_1 = $8 * $4_1 + (1.0 - $8) * $10_1;
    if ($5_1 < 0.0) {
     break label$5
    }
    $9_1 = (1.0 - $13_1 / $11_1) * $5_1;
   }
   $5_1 = $9_1 - $17_1;
   return $16_1 + ($5_1 < 0.0 ? 0.0 : $5_1);
  }
  $2();
  abort();
 }

 function $19($0_1) {
  var $1 = 0.0, $2_1 = 0.0, $3 = 0, $4_1 = 0.0, $5_1 = 0.0, $6 = 0, $7 = 0.0, $8 = 0, $9_1 = 0, $10_1 = 0;
  $6 = global$0 - 16 | 0;
  global$0 = $6;
  wasm2js_scratch_store_f64(+$0_1);
  $8 = wasm2js_scratch_load_i32(1) | 0;
  $10_1 = wasm2js_scratch_load_i32(0) | 0;
  $9_1 = 32;
  $3 = $9_1 & 31;
  if ($9_1 >>> 0 >= 32) {
   $3 = $8 >>> $3 | 0
  } else {
   $3 = ((1 << $3) - 1 & $8) << 32 - $3 | $10_1 >>> $3
  }
  $3 = $3 & 2147483647;
  label$1 : {
   if ($3 >>> 0 <= 1072243195) {
    $1 = 1.0;
    if ($3 >>> 0 < 1044816030) {
     break label$1
    }
    $1 = $0_1 * $0_1;
    $2_1 = $1 * .5;
    $5_1 = 1.0 - $2_1;
    $2_1 = 1.0 - $5_1 - $2_1;
    $4_1 = $2_1;
    $2_1 = $1 * $1;
    $1 = $5_1 + ($4_1 + ($1 * ($1 * ($1 * ($1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($1 * ($1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) + $0_1 * -0.0));
    break label$1;
   }
   $1 = $0_1 - $0_1;
   if ($3 >>> 0 >= 2146435072) {
    break label$1
   }
   $3 = $58($0_1, $6);
   $1 = HEAPF64[$6 >> 3];
   $0_1 = $1 * $1;
   $2_1 = $0_1 * $0_1;
   $5_1 = HEAPF64[$6 + 8 >> 3];
   label$4 : {
    switch (($3 & 3) - 1 | 0) {
    default:
     $4_1 = $0_1 * .5;
     $7 = 1.0 - $4_1;
     $1 = $7 + (1.0 - $7 - $4_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1 * $5_1));
     break label$1;
    case 0:
     $4_1 = $1 * $0_1;
     $1 = -($1 - ($0_1 * ($5_1 * .5 - $4_1 * ($0_1 * $2_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $4_1 * .16666666666666632));
     break label$1;
    case 1:
     $4_1 = $0_1 * .5;
     $7 = 1.0 - $4_1;
     $1 = -($7 + (1.0 - $7 - $4_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1 * $5_1)));
     break label$1;
    case 2:
     break label$4;
    };
   }
   $4_1 = $1 * $0_1;
   $1 = $1 - ($0_1 * ($5_1 * .5 - $4_1 * ($0_1 * $2_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $4_1 * .16666666666666632);
  }
  global$0 = $6 + 16 | 0;
  return $1;
 }

 function $21($0_1) {
  $0_1 = $0_1 | 0;
  $11(HEAP32[20521]);
 }

 function $22() {
  return 82112;
 }

 function $23() {
  return 344272;
 }

 function $24() {
  return 606432;
 }

 function $25() {
  return 868592;
 }

 function $26($0_1, $1, $2_1, $3, $4_1, $5_1, $6, $7, $8, $9_1, $10_1, $11_1, $12_1, $13_1, $14_1) {
  $0_1 = $0_1 | 0;
  $1 = +$1;
  $2_1 = +$2_1;
  $3 = +$3;
  $4_1 = +$4_1;
  $5_1 = +$5_1;
  $6 = +$6;
  $7 = +$7;
  $8 = +$8;
  $9_1 = +$9_1;
  $10_1 = $10_1 | 0;
  $11_1 = +$11_1;
  $12_1 = +$12_1;
  $13_1 = +$13_1;
  $14_1 = +$14_1;
  var $15_1 = 0.0, $16_1 = 0, $17_1 = 0, $18 = 0, $19_1 = 0, $20 = 0, $21_1 = 0.0, $22_1 = 0.0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0, $27_1 = 0.0, $28 = 0, $29 = 0.0, $30_1 = 0.0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0.0, $35 = 0, $36_1 = 0.0, $37 = 0.0, $38_1 = 0.0, $39 = 0.0, $40_1 = 0.0, $41_1 = 0.0, $42_1 = 0, $43_1 = 0.0, $44_1 = 0, $45_1 = 0.0, $46_1 = 0, $47 = 0, $48_1 = 0.0, $49 = 0.0, $50_1 = 0.0, $51 = 0.0, $52 = 0.0, $53 = 0.0, $54_1 = 0.0;
  $17_1 = global$0 + -64 | 0;
  global$0 = $17_1;
  $15_1 = nan;
  label$1 : {
   label$2 : {
    if ($3 > 99.0) {
     break label$2
    }
    if ($3 < 1.0) {
     break label$2
    }
    if ($2_1 > 50.0) {
     break label$2
    }
    if ($2_1 < 1.0) {
     break label$2
    }
    if ($1 > 6.0) {
     break label$2
    }
    if ($0_1 - 3 >>> 0 > 32766) {
     break label$2
    }
    if ($1 < .03) {
     break label$2
    }
    wasm2js_scratch_store_f64(+$11_1);
    $16_1 = wasm2js_scratch_load_i32(1) << 1 | wasm2js_scratch_load_i32(0) >>> 31;
    if (($16_1 | 0) == -2097152 | $16_1 >>> 0 > 4292870144) {
     break label$2
    }
    wasm2js_scratch_store_f64(+$12_1);
    $16_1 = wasm2js_scratch_load_i32(1) << 1 | wasm2js_scratch_load_i32(0) >>> 31;
    if (($16_1 | 0) == -2097152 | $16_1 >>> 0 > 4292870144) {
     break label$2
    }
    HEAP32[$17_1 + 28 >> 2] = 0;
    HEAP32[$17_1 + 20 >> 2] = 0;
    HEAP32[$17_1 + 24 >> 2] = 0;
    HEAP32[$17_1 + 16 >> 2] = 0;
    HEAP32[$17_1 + 8 >> 2] = 0;
    HEAP32[$17_1 + 12 >> 2] = 0;
    label$3 : {
     label$4 : {
      label$5 : {
       if ($0_1) {
        if ($0_1 >>> 0 < 536870912) {
         break label$5
        }
        break label$1;
       }
       HEAP32[$17_1 + 32 >> 2] = 0;
       HEAP32[$17_1 + 52 >> 2] = 344272;
       HEAP32[$17_1 + 56 >> 2] = $17_1 + 20;
       HEAP32[$17_1 + 48 >> 2] = $17_1 + 32;
       $4($17_1 + 48 | 0);
       $19_1 = HEAP32[$17_1 + 20 >> 2];
       $16_1 = HEAP32[$17_1 + 32 >> 2] - $19_1 >> 3;
       HEAP32[$17_1 + 24 >> 2] = $16_1;
       $28 = $0_1 - 1 | 0;
       $35 = $28 >>> 0 > 1;
       break label$4;
      }
      $19_1 = $5($0_1 << 3);
      HEAP32[$17_1 + 28 >> 2] = $0_1;
      HEAP32[$17_1 + 20 >> 2] = $19_1;
      HEAP32[$17_1 + 32 >> 2] = $19_1;
      HEAPF64[$19_1 >> 3] = HEAPF64[43034];
      $16_1 = 1;
      HEAP32[$17_1 + 24 >> 2] = 1;
      $28 = $0_1 - 1 | 0;
      $35 = $28 >>> 0 > 1;
      if ($28 >>> 0 < 2) {
       break label$3
      }
     }
     $20 = $0_1 - 2 | 0;
     $18 = 8;
     while (1) {
      $15_1 = HEAPF64[$18 + 344272 >> 3] + HEAPF64[$18 + 606432 >> 3];
      HEAPF64[$17_1 + 32 >> 3] = $15_1;
      $19_1 = ($16_1 << 3) + $19_1 | 0;
      HEAP32[$17_1 + 44 >> 2] = $19_1;
      $26_1 = HEAP32[$17_1 + 28 >> 2];
      HEAP32[$17_1 + 56 >> 2] = $17_1 + 20;
      HEAP32[$17_1 + 52 >> 2] = $17_1 + 32;
      HEAP32[$17_1 + 48 >> 2] = $17_1 + 44;
      label$8 : {
       if (($16_1 | 0) != ($26_1 | 0)) {
        HEAPF64[$19_1 >> 3] = $15_1;
        $16_1 = $19_1 + 8 | 0;
        break label$8;
       }
       $4($17_1 + 48 | 0);
       $16_1 = HEAP32[$17_1 + 44 >> 2];
      }
      $19_1 = HEAP32[$17_1 + 20 >> 2];
      $16_1 = $16_1 - $19_1 >> 3;
      HEAP32[$17_1 + 24 >> 2] = $16_1;
      $18 = $18 + 8 | 0;
      $20 = $20 - 1 | 0;
      if ($20) {
       continue
      }
      break;
     };
    }
    $36_1 = HEAPF64[($28 << 3) + 606432 >> 3];
    $18 = ($16_1 << 3) + $19_1 | 0;
    HEAP32[$17_1 + 32 >> 2] = $18;
    $19_1 = HEAP32[$17_1 + 28 >> 2];
    $20 = ($0_1 << 3) + 344264 | 0;
    HEAP32[$17_1 + 52 >> 2] = $20;
    HEAP32[$17_1 + 56 >> 2] = $17_1 + 20;
    HEAP32[$17_1 + 48 >> 2] = $17_1 + 32;
    label$10 : {
     if (($16_1 | 0) != ($19_1 | 0)) {
      HEAPF64[$18 >> 3] = HEAPF64[$20 >> 3];
      $16_1 = $18 + 8 | 0;
      break label$10;
     }
     $4($17_1 + 48 | 0);
     $16_1 = HEAP32[$17_1 + 32 >> 2];
    }
    $42_1 = HEAP32[$17_1 + 20 >> 2];
    HEAP32[$17_1 + 24 >> 2] = $16_1 - $42_1 >> 3;
    $18 = HEAP32[$17_1 + 16 >> 2];
    label$12 : {
     if ($0_1 >>> 0 <= $18 >>> 0) {
      $16_1 = $18;
      break label$12;
     }
     if ($0_1 >>> 0 >= 536870912) {
      break label$1
     }
     $20 = HEAP32[$17_1 + 12 >> 2];
     $16_1 = $5($0_1 << 3);
     $19_1 = HEAP32[$17_1 + 8 >> 2];
     $20 = $20 << 3;
     if ($20) {
      wasm2js_memory_copy($16_1, $19_1, $20)
     }
     HEAP32[$17_1 + 16 >> 2] = $0_1;
     HEAP32[$17_1 + 8 >> 2] = $16_1;
     $16_1 = $0_1;
     if (!$19_1) {
      break label$12
     }
     $36($19_1);
     $16_1 = HEAP32[$17_1 + 16 >> 2];
    }
    $15_1 = (HEAPF64[10265] - HEAPF64[10264]) * .5;
    HEAPF64[$17_1 + 32 >> 3] = $15_1;
    $19_1 = HEAP32[$17_1 + 12 >> 2];
    $18 = HEAP32[$17_1 + 8 >> 2] + ($19_1 << 3) | 0;
    HEAP32[$17_1 + 44 >> 2] = $18;
    HEAP32[$17_1 + 56 >> 2] = $17_1 + 8;
    HEAP32[$17_1 + 52 >> 2] = $17_1 + 32;
    HEAP32[$17_1 + 48 >> 2] = $17_1 + 44;
    label$15 : {
     if (($16_1 | 0) != ($19_1 | 0)) {
      HEAPF64[$18 >> 3] = $15_1;
      $16_1 = $18 + 8 | 0;
      break label$15;
     }
     $4($17_1 + 48 | 0);
     $16_1 = HEAP32[$17_1 + 44 >> 2];
    }
    $19_1 = HEAP32[$17_1 + 8 >> 2];
    $16_1 = $16_1 - $19_1 >> 3;
    HEAP32[$17_1 + 12 >> 2] = $16_1;
    if ($35) {
     $20 = $28 - 1 | 0;
     $18 = 82112;
     while (1) {
      $26_1 = $18 + 8 | 0;
      $15_1 = HEAPF64[$26_1 >> 3];
      $15_1 = ($15_1 - HEAPF64[$18 >> 3]) * .5 + (HEAPF64[$18 + 16 >> 3] - $15_1) * .5;
      HEAPF64[$17_1 + 32 >> 3] = $15_1;
      $18 = ($16_1 << 3) + $19_1 | 0;
      HEAP32[$17_1 + 44 >> 2] = $18;
      $19_1 = HEAP32[$17_1 + 16 >> 2];
      HEAP32[$17_1 + 56 >> 2] = $17_1 + 8;
      HEAP32[$17_1 + 52 >> 2] = $17_1 + 32;
      HEAP32[$17_1 + 48 >> 2] = $17_1 + 44;
      label$19 : {
       if (($16_1 | 0) != ($19_1 | 0)) {
        HEAPF64[$18 >> 3] = $15_1;
        $16_1 = $18 + 8 | 0;
        break label$19;
       }
       $4($17_1 + 48 | 0);
       $16_1 = HEAP32[$17_1 + 44 >> 2];
      }
      $19_1 = HEAP32[$17_1 + 8 >> 2];
      $16_1 = $16_1 - $19_1 >> 3;
      HEAP32[$17_1 + 12 >> 2] = $16_1;
      $18 = $26_1;
      $20 = $20 - 1 | 0;
      if ($20) {
       continue
      }
      break;
     };
    }
    $20 = $28 << 3;
    $15_1 = (HEAPF64[$20 + 82112 >> 3] - HEAPF64[($0_1 << 3) + 82096 >> 3]) * .5;
    HEAPF64[$17_1 + 32 >> 3] = $15_1;
    $18 = ($16_1 << 3) + $19_1 | 0;
    HEAP32[$17_1 + 44 >> 2] = $18;
    $19_1 = $20 + 82112 | 0;
    $20 = HEAP32[$17_1 + 16 >> 2];
    HEAP32[$17_1 + 56 >> 2] = $17_1 + 8;
    HEAP32[$17_1 + 52 >> 2] = $17_1 + 32;
    HEAP32[$17_1 + 48 >> 2] = $17_1 + 44;
    label$21 : {
     if (($16_1 | 0) != ($20 | 0)) {
      HEAPF64[$18 >> 3] = $15_1;
      $16_1 = $18 + 8 | 0;
      break label$21;
     }
     $4($17_1 + 48 | 0);
     $16_1 = HEAP32[$17_1 + 44 >> 2];
    }
    $26_1 = HEAP32[$17_1 + 8 >> 2];
    HEAP32[$17_1 + 12 >> 2] = $16_1 - $26_1 >> 3;
    $15_1 = $4_1 * .017453292519943295;
    $4_1 = $19($15_1);
    $6 = $6 * .017453292519943295;
    $21_1 = $19($6);
    $23_1 = $7 * .017453292519943295;
    $5_1 = $23_1 - $5_1 * .017453292519943295;
    $24_1 = $19($5_1);
    $15_1 = $27($15_1);
    $7 = $27($6);
    $6 = $4_1 * $21_1;
    $5_1 = $6 * $27($5_1);
    $22_1 = $5_1;
    $21_1 = $7 - $15_1 * ($15_1 * $7 + $6 * $24_1);
    $6 = $21_1;
    $7 = $5_1 + $6;
    __inlined_func$28 : {
     if (!($6 == $6 & $5_1 == $5_1)) {
      break __inlined_func$28
     }
     wasm2js_scratch_store_f64(+$6);
     $25_1 = wasm2js_scratch_load_i32(1) | 0;
     $46_1 = wasm2js_scratch_load_i32(0) | 0;
     $18 = $25_1;
     if (!($46_1 | $18 - 1072693248)) {
      $7 = $30($22_1);
      break __inlined_func$28;
     }
     $47 = $18 >>> 30 & 2;
     $25_1 = $47;
     wasm2js_scratch_store_f64(+$22_1);
     $16_1 = wasm2js_scratch_load_i32(1) | 0;
     $20 = wasm2js_scratch_load_i32(0) | 0;
     $25_1 = $25_1 | $16_1 >>> 31;
     label$30 : {
      label$41 : {
       label$52 : {
        label$6 : {
         label$73 : {
          $16_1 = $16_1 & 2147483647;
          if (!($20 | $16_1)) {
           switch ($25_1 - 2 | 0) {
           case 1:
            break label$6;
           case 0:
            break label$73;
           default:
            break label$30;
           }
          }
          $18 = $18 & 2147483647;
          if (!($46_1 | $18)) {
           wasm2js_scratch_store_f64(1.5707963267948966);
           $25_1 = wasm2js_scratch_load_i32(1) | 0;
           $18 = wasm2js_scratch_load_i32(0) | 0;
           $25_1 = $25_1 & 2147483647;
           wasm2js_scratch_store_f64(+$22_1);
           $16_1 = wasm2js_scratch_load_i32(1) | 0;
           $20 = wasm2js_scratch_load_i32(0) & 0;
           $25_1 = $25_1 | $16_1 & -2147483648;
           wasm2js_scratch_store_i32(0, $18 | $20);
           wasm2js_scratch_store_i32(1, $25_1 | 0);
           $7 = +wasm2js_scratch_load_f64();
           break __inlined_func$28;
          }
          if (($18 | 0) != 2146435072) {
           break label$52
          }
          if (($16_1 | 0) != 2146435072) {
           break label$41
          }
          $7 = HEAPF64[($25_1 << 3) + 68192 >> 3];
          break __inlined_func$28;
         }
         $7 = 3.141592653589793;
         break __inlined_func$28;
        }
        $7 = -3.141592653589793;
        break __inlined_func$28;
       }
       if (!(($16_1 | 0) != 2146435072 & $16_1 >>> 0 <= $18 + 67108864 >>> 0)) {
        wasm2js_scratch_store_f64(1.5707963267948966);
        $25_1 = wasm2js_scratch_load_i32(1) | 0;
        $18 = wasm2js_scratch_load_i32(0) | 0;
        $25_1 = $25_1 & 2147483647;
        wasm2js_scratch_store_f64(+$22_1);
        $16_1 = wasm2js_scratch_load_i32(1) | 0;
        $20 = wasm2js_scratch_load_i32(0) & 0;
        $25_1 = $25_1 | $16_1 & -2147483648;
        wasm2js_scratch_store_i32(0, $18 | $20);
        wasm2js_scratch_store_i32(1, $25_1 | 0);
        $7 = +wasm2js_scratch_load_f64();
        break __inlined_func$28;
       }
       label$124 : {
        if ($47) {
         $7 = 0.0;
         if ($18 >>> 0 > $16_1 + 67108864 >>> 0) {
          break label$124
         }
        }
        $7 = $30(Math_abs($22_1 / $6));
       }
       $22_1 = $7;
       label$14 : {
        switch ($25_1 - 1 | 0) {
        case 0:
         $7 = -$22_1;
         break __inlined_func$28;
        case 1:
         $7 = 3.141592653589793 - ($22_1 + -1.2246467991473532e-16);
         break __inlined_func$28;
        case 2:
         break label$14;
        default:
         break label$30;
        };
       }
       $7 = $22_1 + -1.2246467991473532e-16 + -3.141592653589793;
       break __inlined_func$28;
      }
      $22_1 = HEAPF64[($25_1 << 3) + 68224 >> 3];
     }
     $7 = $22_1;
    }
    $6 = HEAPF64[$19_1 >> 3];
    $24_1 = $6 * .5 / 6371.0;
    $22_1 = $27($24_1);
    $7 = $19(Math_abs($5_1) < 1.0e-09 ? (Math_abs($21_1) < 1.0e-09 ? $23_1 : $7) : $7);
    $4_1 = $15_1 * $19($24_1) + $7 * ($4_1 * $22_1);
    wasm2js_scratch_store_f64(+$4_1);
    $19_1 = wasm2js_scratch_load_i32(1) | 0;
    $18 = wasm2js_scratch_load_i32(0) | 0;
    $16_1 = $19_1;
    $19_1 = $16_1 & 2147483647;
    __inlined_func$29 : {
     if ($19_1 >>> 0 >= 1072693248) {
      $5_1 = $4_1 * 1.5707963267948966 + 7.52316384526264e-37;
      if (!($18 | $19_1 - 1072693248)) {
       break __inlined_func$29
      }
      $5_1 = 0.0 / ($4_1 - $4_1);
      break __inlined_func$29;
     }
     label$36 : {
      if ($19_1 >>> 0 <= 1071644671) {
       if ($19_1 + -1048576 >>> 0 < 1044381696) {
        break label$36
       }
       $5_1 = $4_1 * $4_1;
       $5_1 = $4_1 * ($5_1 * ($5_1 * ($5_1 * ($5_1 * ($5_1 * ($5_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($5_1 * ($5_1 * ($5_1 * ($5_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0)) + $4_1;
       break __inlined_func$29;
      }
      $4_1 = (1.0 - Math_abs($4_1)) * .5;
      $15_1 = $4_1 * ($4_1 * ($4_1 * ($4_1 * ($4_1 * ($4_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($4_1 * ($4_1 * ($4_1 * ($4_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0);
      $5_1 = Math_sqrt($4_1);
      label$57 : {
       if ($19_1 >>> 0 >= 1072640819) {
        $4_1 = $5_1 * $15_1 + $5_1;
        $4_1 = 1.5707963267948966 - ($4_1 + $4_1 + -6.123233995736766e-17);
        break label$57;
       }
       wasm2js_scratch_store_f64(+$5_1);
       $19_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_store_i32(0, wasm2js_scratch_load_i32(0) & 0);
       wasm2js_scratch_store_i32(1, $19_1 | 0);
       $7 = +wasm2js_scratch_load_f64();
       $4_1 = ($4_1 - $7 * $7) / ($5_1 + $7);
       $4_1 = .7853981633974483 - ($7 + $7) - (($5_1 + $5_1) * $15_1 - (6.123233995736766e-17 - ($4_1 + $4_1))) + .7853981633974483;
      }
      $4_1 = ($16_1 | 0) < 0 ? -$4_1 : $4_1;
     }
     $5_1 = $4_1;
    }
    $23_1 = $5_1 / .017453292519943295;
    $20 = $28 << 3;
    $5_1 = 0.0;
    label$23 : {
     if (!$0_1) {
      $4_1 = 0.0;
      $7 = 0.0;
      $15_1 = 0.0;
      break label$23;
     }
     $18 = 868592;
     $19_1 = $0_1;
     $16_1 = $26_1;
     $4_1 = 0.0;
     $15_1 = 0.0;
     $7 = 0.0;
     while (1) {
      label$26 : {
       label$27 : {
        switch (HEAP32[$18 >> 2] - 1 | 0) {
        case 3:
         $21_1 = HEAPF64[$16_1 >> 3];
         $15_1 = $15_1 + $21_1;
         $7 = $7 + $21_1;
         break label$26;
        case 2:
         $5_1 = $5_1 < $15_1 ? $15_1 : $5_1;
         $15_1 = 0.0;
         $7 = $7 + HEAPF64[$16_1 >> 3];
         break label$26;
        case 0:
         $5_1 = $5_1 < $15_1 ? $15_1 : $5_1;
         $4_1 = $4_1 < $7 ? $7 : $4_1;
         $15_1 = 0.0;
         $7 = 0.0;
         break label$26;
        default:
         break label$27;
        };
       }
       $21_1 = HEAPF64[$16_1 >> 3];
       $15_1 = $15_1 + $21_1;
       $7 = $7 + $21_1;
      }
      $18 = $18 + 4 | 0;
      $16_1 = $16_1 + 8 | 0;
      $19_1 = $19_1 - 1 | 0;
      if ($19_1) {
       continue
      }
      break;
     };
    }
    $30_1 = HEAPF64[$20 + 344272 >> 3];
    $29 = HEAPF64[43034];
    $4_1 = -($4_1 < $7 ? $7 : $4_1);
    $43_1 = 1.0 - $14($16($5_1 < $15_1 ? $15_1 : $5_1, 2.41) * -.000412);
    $15_1 = $16($16(10.0, $4_1 / ($43_1 * -6.6 + 16.0)) + $16(10.0, ($43_1 * .354 + .496) * -5.0), .2);
    $15_1 = $15_1 > 1.0 ? 1.0 : $15_1;
    $7 = Math_abs($23_1);
    label$31 : {
     if ($7 <= 70.0) {
      $34_1 = $16(10.0, $7 * -.015 + 1.67) * $15_1 * $16($15_1, $7 * .0176 + -.935);
      break label$31;
     }
     $34_1 = $15_1 * 4.17 * $16($15_1, .3);
    }
    $7 = 157.0 / (157.0 - $11_1);
    label$33 : {
     if (!$0_1) {
      $19_1 = 0;
      $15_1 = 0.0;
      break label$33;
     }
     label$35 : {
      if (($0_1 | 0) == 1) {
       $15_1 = 0.0;
       $19_1 = 0;
       break label$35;
      }
      $25_1 = $0_1 & 1;
      $15_1 = 0.0;
      $19_1 = 0;
      $18 = 868592;
      $44_1 = $0_1 & -2;
      $20 = $44_1;
      $16_1 = $26_1;
      while (1) {
       if (HEAP32[$18 >> 2] == 1) {
        $15_1 = $15_1 + HEAPF64[$16_1 >> 3];
        $19_1 = $19_1 + 1 | 0;
       }
       if (HEAP32[$18 + 4 >> 2] == 1) {
        $15_1 = $15_1 + HEAPF64[$16_1 + 8 >> 3];
        $19_1 = $19_1 + 1 | 0;
       }
       $18 = $18 + 8 | 0;
       $16_1 = $16_1 + 16 | 0;
       $20 = $20 - 2 | 0;
       if ($20) {
        continue
       }
       break;
      };
      if (!$25_1) {
       break label$33
      }
     }
     if (HEAP32[($44_1 << 2) + 868592 >> 2] != 1) {
      break label$33
     }
     $19_1 = $19_1 + 1 | 0;
     $15_1 = $15_1 + HEAPF64[($44_1 << 3) + $26_1 >> 3];
    }
    $32_1 = $7 * 6371.0;
    $37 = ($0_1 | 0) == ($19_1 | 0) ? 1.0 : $15_1 / $6;
    label$40 : {
     if (!($37 >= .75)) {
      break label$40
     }
     label$419 : {
      label$42 : {
       if ($13_1 == $13_1) {
        break label$42
       }
       if (!$0_1) {
        break label$419
       }
       $13_1 = 0.0;
       $18 = 868592;
       $16_1 = $26_1;
       $19_1 = $0_1;
       while (1) {
        if (HEAP32[$18 >> 2] == 1) {
         break label$42
        }
        $18 = $18 + 4 | 0;
        $13_1 = $13_1 + HEAPF64[$16_1 >> 3];
        $16_1 = $16_1 + 8 | 0;
        $19_1 = $19_1 - 1 | 0;
        if ($19_1) {
         continue
        }
        break;
       };
      }
      $18 = $14_1 == $14_1;
      $14_1 = $18 ? $14_1 : 0.0;
      if ($18) {
       break label$40
      }
      if (!$0_1) {
       break label$40
      }
      $18 = ($0_1 << 2) + 868588 | 0;
      $16_1 = ($26_1 + ($0_1 << 3) | 0) - 8 | 0;
      $14_1 = 0.0;
      $19_1 = $0_1;
      while (1) {
       if (HEAP32[$18 >> 2] == 1) {
        break label$40
       }
       $18 = $18 - 4 | 0;
       $14_1 = $14_1 + HEAPF64[$16_1 >> 3];
       $16_1 = $16_1 - 8 | 0;
       $19_1 = $19_1 - 1 | 0;
       if ($19_1) {
        continue
       }
       break;
      };
      break label$40;
     }
     $13_1 = 0.0;
     if ($14_1 == $14_1) {
      break label$40
     }
     $14_1 = 0.0;
    }
    $11_1 = $8 + $29;
    $8 = $9_1 + $30_1;
    $5_1 = $32_1 + $32_1;
    label$45 : {
     if (!$35) {
      $23_1 = -1797693134862315708145274.0e284;
      $18 = 0;
      break label$45;
     }
     $23_1 = -1797693134862315708145274.0e284;
     $18 = 0;
     $16_1 = 8;
     $19_1 = 1;
     $15_1 = -1797693134862315708145274.0e284;
     while (1) {
      $7 = HEAPF64[$16_1 + 82112 >> 3];
      $7 = $30((HEAPF64[$16_1 + 344272 >> 3] - $11_1) / ($7 * 1.0e3) - $7 / $5_1) * 1.0e3;
      $20 = $15_1 < $7;
      $15_1 = $20 ? $7 : $15_1;
      $23_1 = $20 ? $7 : $23_1;
      $18 = $20 ? $19_1 : $18;
      $16_1 = $16_1 + 8 | 0;
      $19_1 = $19_1 + 1 | 0;
      if (($19_1 | 0) != ($28 | 0)) {
       continue
      }
      break;
     };
    }
    $41_1 = $6 * 1.0e3;
    $31_1 = $6 / $5_1;
    $38_1 = $30(($8 - $11_1) / $41_1 - $31_1) * 1.0e3;
    label$48 : {
     if (!($38_1 < $23_1)) {
      $18 = 0;
      if ($35) {
       $16_1 = $28 - 1 | 0;
       $24_1 = .2998 / $1;
       $22_1 = $6 * .002;
       $33_1 = 1.0 / $32_1 * 500.0;
       $7 = -1797693134862315708145274.0e284;
       $21_1 = 0.0;
       $18 = 8;
       $5_1 = 1.0;
       while (1) {
        $15_1 = HEAPF64[$18 + 82112 >> 3];
        $4_1 = $6 - $15_1;
        $15_1 = ($33_1 * $15_1 * $4_1 + HEAPF64[$18 + 344272 >> 3] - ($11_1 * $4_1 + $8 * $15_1) / $6) * Math_sqrt($22_1 / ($4_1 * ($15_1 * $24_1)));
        $19_1 = $7 < $15_1;
        $7 = $19_1 ? $15_1 : $7;
        $21_1 = $19_1 ? $5_1 : $21_1;
        $18 = $18 + 8 | 0;
        $5_1 = $5_1 + 1.0;
        $16_1 = $16_1 - 1 | 0;
        if ($16_1) {
         continue
        }
        break;
       };
       $18 = ~~$21_1 >>> 0;
      }
      $33_1 = $30(($11_1 - $8) / $41_1 - $31_1) * 1.0e3;
      $19_1 = $18;
      $31_1 = HEAPF64[($18 << 3) + 82112 >> 3];
      $4_1 = $31_1;
      break label$48;
     }
     $31_1 = HEAPF64[($18 << 3) + 82112 >> 3];
     label$5210 : {
      if (!$35) {
       $19_1 = 0;
       $33_1 = -1797693134862315708145274.0e284;
       break label$5210;
      }
      $19_1 = 0;
      $33_1 = -1797693134862315708145274.0e284;
      $16_1 = 8;
      $20 = 1;
      $15_1 = -1797693134862315708145274.0e284;
      while (1) {
       $7 = $6 - HEAPF64[$16_1 + 82112 >> 3];
       $7 = $30((HEAPF64[$16_1 + 344272 >> 3] - $8) / ($7 * 1.0e3) - $7 / $5_1) * 1.0e3;
       $26_1 = $15_1 < $7;
       $15_1 = $26_1 ? $7 : $15_1;
       $33_1 = $26_1 ? $7 : $33_1;
       $19_1 = $26_1 ? $20 : $19_1;
       $16_1 = $16_1 + 8 | 0;
       $20 = $20 + 1 | 0;
       if (($20 | 0) != ($28 | 0)) {
        continue
       }
       break;
      };
     }
     $4_1 = HEAPF64[($19_1 << 3) + 82112 >> 3];
    }
    $39 = $4_1;
    $24_1 = 0.0;
    $21_1 = 0.0;
    if ($0_1 >>> 0 >= 2) {
     $20 = $0_1 - 1 | 0;
     $15_1 = HEAPF64[10264];
     $16_1 = 8;
     $5_1 = $29;
     while (1) {
      $7 = HEAPF64[$16_1 + 82112 >> 3];
      $22_1 = $7 - $15_1;
      $4_1 = HEAPF64[$16_1 + 344272 >> 3];
      $21_1 = $22_1 * ($5_1 + $4_1) + $21_1;
      $24_1 = $22_1 * ($4_1 * ($7 + $7 + $15_1) + $5_1 * ($15_1 + $15_1 + $7)) + $24_1;
      $16_1 = $16_1 + 8 | 0;
      $5_1 = $4_1;
      $15_1 = $7;
      $20 = $20 - 1 | 0;
      if ($20) {
       continue
      }
      break;
     };
    }
    $40_1 = $6 * $6;
    $22_1 = ($24_1 - $21_1 * $6) / $40_1;
    $15_1 = $22_1;
    $27_1 = (($21_1 + $21_1) * $6 - $24_1) / $40_1;
    $21_1 = $27_1;
    label$5711 : {
     if (!$35) {
      break label$5711
     }
     $20 = $28 - 1 | 0;
     $7 = -1797693134862315708145274.0e284;
     $16_1 = 8;
     $5_1 = -1797693134862315708145274.0e284;
     $4_1 = -1797693134862315708145274.0e284;
     while (1) {
      $21_1 = HEAPF64[$16_1 + 82112 >> 3];
      $24_1 = $6 - $21_1;
      $15_1 = HEAPF64[$16_1 + 344272 >> 3] - ($11_1 * $24_1 + $8 * $21_1) / $6;
      $7 = $7 < $15_1 ? $15_1 : $7;
      $24_1 = $15_1 / $24_1;
      $4_1 = $4_1 < $24_1 ? $24_1 : $4_1;
      $15_1 = $15_1 / $21_1;
      $5_1 = $5_1 < $15_1 ? $15_1 : $5_1;
      $16_1 = $16_1 + 8 | 0;
      $20 = $20 - 1 | 0;
      if ($20) {
       continue
      }
      break;
     };
     $15_1 = $22_1;
     $21_1 = $27_1;
     if ($7 <= 0.0) {
      break label$5711
     }
     $21_1 = $4_1 + $5_1;
     $15_1 = $22_1 - $7 * ($4_1 / $21_1);
     $21_1 = $27_1 - $7 * ($5_1 / $21_1);
    }
    $24_1 = $21_1;
    $21_1 = $6 - $39;
    $5_1 = $27_1 > $29 ? $29 : $27_1;
    $39 = $22_1 > $30_1 ? $30_1 : $22_1;
    $30_1 = $15_1 > $30_1 ? $30_1 : $15_1;
    $27_1 = $24_1 > $29 ? $29 : $24_1;
    $15_1 = -1797693134862315708145274.0e284;
    if ($18 >>> 0 <= $19_1 >>> 0) {
     $4_1 = ($39 - $5_1) / $6;
     $16_1 = $18 << 3;
     while (1) {
      $7 = HEAPF64[$16_1 + 344272 >> 3] - ($4_1 * HEAPF64[$16_1 + 82112 >> 3] + $5_1);
      $15_1 = $7 > $15_1 ? $7 : $15_1;
      $16_1 = $16_1 + 8 | 0;
      $18 = $18 + 1 | 0;
      if ($19_1 >>> 0 >= $18 >>> 0) {
       continue
      }
      break;
     };
    }
    $48_1 = $31_1 + $21_1;
    $45_1 = $14($48_1 / -10.0);
    $49 = $13($34_1 / 50.0);
    $24_1 = $13($1);
    $7 = ($11_1 - $8) / 1.0e3;
    $50_1 = $13(Math_sqrt($40_1 + $7 * $7));
    $51 = $13($2_1 / 50.0);
    $18 = ($10_1 | 0) != 0;
    $22_1 = $17($1, $11_1, $8, $18, $32_1, 1.0 / $32_1, $0_1, $42_1, $37, $27_1, $30_1);
    label$61 : {
     if ($2_1 > 49.99) {
      $29 = $22_1;
      if ($2_1 < 50.01) {
       break label$61
      }
     }
     $27_1 = $17($1, $11_1, $8, $18, 19113.0, 5.232041019201591e-05, $0_1, $42_1, $37, $27_1, $30_1) - $22_1;
     if ($2_1 > $34_1) {
      $7 = $2_1 / 100.0;
      $7 = $7 < 1.0e-06 ? 1.0e-06 : $7;
      $7 = $7 > .999999 ? .999999 : $7;
      label$64 : {
       if ($7 <= .5) {
        $7 = Math_sqrt($31($7) * -2.0);
        $4_1 = $7 - ($7 * ($7 * .010328 + .802853) + 2.515516698) / ($7 * ($7 * ($7 * .001308 + .189269) + 1.432788) + 1.0);
        break label$64;
       }
       $7 = Math_sqrt($31(1.0 - $7) * -2.0);
       $4_1 = (($7 * .010328 + .802853) * $7 + 2.515516698) / ((($7 * .001308 + .189269) * $7 + 1.432788) * $7 + 1.0) - $7;
      }
      $7 = $34_1 / 100.0;
      $7 = $7 < 1.0e-06 ? 1.0e-06 : $7;
      $7 = $7 > .999999 ? .999999 : $7;
      label$66 : {
       if ($7 <= .5) {
        $7 = Math_sqrt($31($7) * -2.0);
        $7 = $7 - ($7 * ($7 * .010328 + .802853) + 2.515516698) / ($7 * ($7 * ($7 * .001308 + .189269) + 1.432788) + 1.0);
        break label$66;
       }
       $7 = Math_sqrt($31(1.0 - $7) * -2.0);
       $7 = (($7 * .010328 + .802853) * $7 + 2.515516698) / ((($7 * .001308 + .189269) * $7 + 1.432788) * $7 + 1.0) - $7;
      }
      $4_1 = $4_1 / $7;
     } else {
      $4_1 = 1.0
     }
     $29 = $27_1 * $4_1 + $22_1;
    }
    $18 = $23_1 < $38_1;
    $4_1 = 1.0;
    label$68 : {
     if ($9_1 < $36_1) {
      break label$68
     }
     $4_1 = 0.0;
     if (!($36_1 + 10.0 > $9_1)) {
      break label$68
     }
     $4_1 = ($9_1 - $36_1) / -10.0 + 1.0;
    }
    $52 = $4_1;
    $4_1 = $18 ? $38_1 : $23_1;
    $30_1 = $41_1 / $32_1;
    $41_1 = HEAPF64[10262];
    $18 = HEAP32[$17_1 + 8 >> 2];
    if ($18) {
     HEAP32[$17_1 + 12 >> 2] = 0;
     $36($18);
    }
    $7 = $30_1 + $4_1;
    $18 = HEAP32[$17_1 + 20 >> 2];
    if ($18) {
     HEAP32[$17_1 + 24 >> 2] = 0;
     $36($18);
    }
    $9_1 = $7 + $33_1;
    $7 = $3 / 100.0;
    $7 = $7 < 1.0e-06 ? 1.0e-06 : $7;
    $7 = $7 > .999999 ? .999999 : $7;
    label$7314 : {
     if ($7 <= .5) {
      $7 = Math_sqrt($31($7) * -2.0);
      $3 = $7 - ($7 * ($7 * .010328 + .802853) + 2.515516698) / ($7 * ($7 * ($7 * .001308 + .189269) + 1.432788) + 1.0);
      break label$7314;
     }
     $7 = Math_sqrt($31(1.0 - $7) * -2.0);
     $3 = (($7 * .010328 + .802853) * $7 + 2.515516698) / ((($7 * .001308 + .189269) * $7 + 1.432788) * $7 + 1.0) - $7;
    }
    $53 = $3;
    $7 = $21_1 * -.1 + $33_1;
    $54_1 = $32(($9_1 + -.3) * 2.4000000000000004 / .3);
    $27_1 = 0.0;
    $38_1 = 0.0;
    $23_1 = $31_1 * -.1 + $4_1;
    if ($23_1 > 0.0) {
     $3 = $16($1, .3333333333333333);
     $38_1 = $13($23_1 * .361 * Math_sqrt($1 * $31_1) + 1.0) * 20.0 + $3 * ($23_1 * .264);
    }
    $23_1 = 1.0 - $45_1;
    $3 = $24_1 * 20.0;
    if ($7 > 0.0) {
     $27_1 = $16($1, .3333333333333333);
     $27_1 = $13($7 * .361 * Math_sqrt($1 * $21_1) + 1.0) * 20.0 + $27_1 * ($7 * .264);
    }
    $40_1 = $23_1 * 2.6;
    $7 = $3 + 92.4;
    $45_1 = $50_1 * 20.0;
    $36_1 = 0.0;
    $3 = 0.0;
    $23_1 = 0.0;
    label$77 : {
     if (!($37 >= .75)) {
      break label$77
     }
     $23_1 = 0.0;
     label$78 : {
      if (!($13_1 <= $31_1)) {
       break label$78
      }
      $23_1 = 0.0;
      if (!($13_1 <= 5.0)) {
       break label$78
      }
      $23_1 = $14($13_1 * ($13_1 * -.25));
      $23_1 = ($32((50.0 - $11_1) * .07) + 1.0) * ($23_1 * -3.0);
     }
     if (!($14_1 <= $21_1)) {
      break label$77
     }
     if (!($14_1 <= 5.0)) {
      break label$77
     }
     $14_1 = $14($14_1 * ($14_1 * -.25));
     $3 = ($32((50.0 - $8) * .07) + 1.0) * ($14_1 * -3.0);
    }
    $14_1 = $45_1 + $7;
    $7 = $51 * $40_1;
    if ($1 < .5) {
     $36_1 = $1 * 92.5 * $1 + ($1 * -137.0 + 45.375)
    }
    $13_1 = $54_1 + 1.0;
    $7 = $14_1 + $7;
    $8 = $8 - $39;
    $11_1 = $11_1 - $5_1;
    $5_1 = 1.0;
    if ($15_1 > 10.0) {
     $5_1 = $6 - $31_1 - $21_1;
     $5_1 = $14((($5_1 > 40.0 ? 40.0 : $5_1) * 6.0 + 43.0) * (($15_1 + -10.0) * -.000046));
    }
    $13_1 = $13_1 * -.5;
    $15_1 = $7 + $29;
    $11_1 = Math_sqrt($11_1) + Math_sqrt($8);
    $8 = $6 * (500.0 / $32_1 * $6) / ($11_1 * $11_1);
    $11_1 = $43_1 * $16($6, 3.1) * -3.5e-09 + -.6;
    $11_1 = $16($8, $11_1 < -3.4 ? -3.4 : $11_1);
    $11_1 = $34_1 * ($11_1 > 1.0 ? 1.0 : $11_1) * $5_1;
    $5_1 = $13($11_1);
    $8 = $16($6, 1.13);
    $11_1 = $2_1 / $11_1;
    $5_1 = $16($11_1, 1.076 / $16(2.0058 - $5_1, 1.012) * $14($8 * (($5_1 * ($5_1 * .198) + ($5_1 * -4.8 + 9.51)) * -1.0e-06)));
    $11_1 = $13($11_1);
    $8 = $16($1, .3333333333333333);
    $39 = $13($48_1) * 20.0;
    $32_1 = $8 * ($32_1 * 5.0e-05);
    $8 = $31_1 * .1;
    $8 = $30_1 + ($4_1 > $8 ? $8 : $4_1);
    $4_1 = $21_1 * .1;
    $4_1 = $3 + ($23_1 + ($27_1 + ($38_1 + ($39 + ($24_1 * 20.0 + 102.45) + $36_1)))) + ($32_1 * ($8 + ($4_1 < $33_1 ? $4_1 : $33_1)) + ($5_1 * 12.0 + ($11_1 * ($6 * .0037 + 1.2) + -12.0)));
    $5_1 = $13($1 * .5);
    $5_1 = $12_1 * -.15 + ($9_1 * .573 + ($13($6) * 20.0 + ($24_1 * 25.0 + $5_1 * ($5_1 * -2.5) + 190.1)));
    $21_1 = $16($13(50.0 / $2_1), .7) * -10.125;
    if ($2_1 < $34_1) {
     $11_1 = (1.0 - $37) * $29 + $7
    } else {
     $11_1 = $14_1 + $22_1;
     $9_1 = (1.0 - $37) * $29 + ($49 * $40_1 + $14_1) - $11_1;
     if ($2_1 > $34_1) {
      $8 = $2_1 / 100.0;
      $8 = $8 < 1.0e-06 ? 1.0e-06 : $8;
      $8 = $8 > .999999 ? .999999 : $8;
      label$84 : {
       if ($8 <= .5) {
        $8 = Math_sqrt($31($8) * -2.0);
        $2_1 = $8 - ($8 * ($8 * .010328 + .802853) + 2.515516698) / ($8 * ($8 * ($8 * .001308 + .189269) + 1.432788) + 1.0);
        break label$84;
       }
       $8 = Math_sqrt($31(1.0 - $8) * -2.0);
       $2_1 = (($8 * .010328 + .802853) * $8 + 2.515516698) / ((($8 * .001308 + .189269) * $8 + 1.432788) * $8 + 1.0) - $8;
      }
      $8 = $34_1 / 100.0;
      $8 = $8 < 1.0e-06 ? 1.0e-06 : $8;
      $8 = $8 > .999999 ? .999999 : $8;
      label$86 : {
       if ($8 <= .5) {
        $8 = Math_sqrt($31($8) * -2.0);
        $3 = $8 - ($8 * ($8 * .010328 + .802853) + 2.515516698) / ($8 * ($8 * ($8 * .001308 + .189269) + 1.432788) + 1.0);
        break label$86;
       }
       $8 = Math_sqrt($31(1.0 - $8) * -2.0);
       $3 = (($8 * .010328 + .802853) * $8 + 2.515516698) / ((($8 * .001308 + .189269) * $8 + 1.432788) * $8 + 1.0) - $8;
      }
      $2_1 = $2_1 / $3;
     } else {
      $2_1 = 1.0
     }
     $11_1 = $9_1 * $2_1 + $11_1;
    }
    $8 = $13_1 + 1.0;
    $5_1 = $21_1 + $5_1;
    $4_1 = $31($14($4_1 / 2.5) + $14($7 / 2.5)) * 2.5;
    if (!($15_1 < $4_1)) {
     $15_1 = ($15_1 - $4_1) * (($32(($6 + -20.0) * 1.5 / 20.0) + 1.0) * -.5 + 1.0) + $4_1
    }
    $6 = $16($41_1, .28);
    $15_1 = $13($16(10.0, $5_1 * -.2) + $16(10.0, (($11_1 - $15_1) * $8 + $15_1) * -.2)) * -5.0 + 0.0 - $53 * ($6 * ($1 * .024 + .52) * $52);
    $15_1 = $7 < $15_1 ? $15_1 : $7;
   }
   global$0 = $17_1 - -64 | 0;
   return +$15_1;
  }
  $2();
  abort();
 }

 function $27($0_1) {
  var $1 = 0.0, $2_1 = 0, $3 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6 = 0, $7 = 0.0, $8 = 0, $9_1 = 0, $10_1 = 0;
  $6 = global$0 - 16 | 0;
  global$0 = $6;
  wasm2js_scratch_store_f64(+$0_1);
  $8 = wasm2js_scratch_load_i32(1) | 0;
  $10_1 = wasm2js_scratch_load_i32(0) | 0;
  $9_1 = 32;
  $2_1 = $9_1 & 31;
  if ($9_1 >>> 0 >= 32) {
   $2_1 = $8 >>> $2_1 | 0
  } else {
   $2_1 = ((1 << $2_1) - 1 & $8) << 32 - $2_1 | $10_1 >>> $2_1
  }
  $2_1 = $2_1 & 2147483647;
  label$1 : {
   if ($2_1 >>> 0 <= 1072243195) {
    if ($2_1 >>> 0 < 1045430272) {
     break label$1
    }
    $1 = $0_1 * $0_1;
    $0_1 = $0_1 * $1 * ($1 * ($1 * ($1 * $1) * ($1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($1 * ($1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249)) + -.16666666666666632) + $0_1;
    break label$1;
   }
   if ($2_1 >>> 0 >= 2146435072) {
    $0_1 = $0_1 - $0_1;
    break label$1;
   }
   $2_1 = $58($0_1, $6);
   $1 = HEAPF64[$6 >> 3];
   $0_1 = $1 * $1;
   $4_1 = $0_1 * $0_1;
   $5_1 = HEAPF64[$6 + 8 >> 3];
   label$4 : {
    switch (($2_1 & 3) - 1 | 0) {
    default:
     $3 = $1 * $0_1;
     $0_1 = $1 - ($0_1 * ($5_1 * .5 - $3 * ($0_1 * $4_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $3 * .16666666666666632);
     break label$1;
    case 0:
     $3 = $0_1 * .5;
     $7 = 1.0 - $3;
     $0_1 = $7 + (1.0 - $7 - $3 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $4_1 * $4_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1 * $5_1));
     break label$1;
    case 1:
     $3 = $1 * $0_1;
     $0_1 = -($1 - ($0_1 * ($5_1 * .5 - $3 * ($0_1 * $4_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $3 * .16666666666666632));
     break label$1;
    case 2:
     break label$4;
    };
   }
   $3 = $0_1 * .5;
   $7 = 1.0 - $3;
   $0_1 = -($7 + (1.0 - $7 - $3 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $4_1 * $4_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1 * $5_1)));
  }
  global$0 = $6 + 16 | 0;
  return $0_1;
 }

 function $30($0_1) {
  var $1 = 0, $2_1 = 0.0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0.0, $8 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $5_1 = wasm2js_scratch_load_i32(1) | 0;
  $6 = wasm2js_scratch_load_i32(0) | 0;
  $4_1 = $6;
  $3 = 32;
  $1 = $3 & 31;
  if (($3 & 63) >>> 0 >= 32) {
   $4_1 = $5_1 >>> $1 | 0
  } else {
   $4_1 = ((1 << $1) - 1 & $5_1) << 32 - $1 | $4_1 >>> $1
  }
  $1 = $4_1 & 2147483647;
  label$1 : {
   if ($1 >>> 0 >= 1141899264) {
    if ($0_1 != $0_1) {
     break label$1
    }
    wasm2js_scratch_store_f64(1.5707963267948966);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $1 = wasm2js_scratch_load_i32(0) | 0;
    $3 = $5_1 & 2147483647;
    wasm2js_scratch_store_f64(+$0_1);
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $6 = wasm2js_scratch_load_i32(0) & 0;
    $5_1 = $4_1 & -2147483648 | $3;
    wasm2js_scratch_store_i32(0, $1 | $6);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    return +wasm2js_scratch_load_f64();
   }
   label$3 : {
    if ($1 >>> 0 <= 1071382527) {
     $3 = -1;
     if ($1 >>> 0 >= 1044381696) {
      break label$3
     }
     break label$1;
    }
    $0_1 = Math_abs($0_1);
    if ($1 >>> 0 <= 1072889855) {
     if ($1 >>> 0 <= 1072037887) {
      $0_1 = ($0_1 + $0_1 + -1.0) / ($0_1 + 2.0);
      $3 = 0;
      break label$3;
     }
     $0_1 = ($0_1 + -1.0) / ($0_1 + 1.0);
     $3 = 1;
     break label$3;
    }
    if ($1 >>> 0 <= 1073971199) {
     $0_1 = ($0_1 + -1.5) / ($0_1 * 1.5 + 1.0);
     $3 = 2;
     break label$3;
    }
    $0_1 = -1.0 / $0_1;
    $3 = 3;
   }
   $7 = $0_1 * $0_1;
   $2_1 = $7 * $7;
   $8 = $2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * -.036531572744216916 + -.058335701337905735) + -.0769187620504483) + -.11111110405462356) + -.19999999999876483);
   $2_1 = $7 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * .016285820115365782 + .049768779946159324) + .06661073137387531) + .09090887133436507) + .14285714272503466) + .3333333333333293);
   if ($1 >>> 0 <= 1071382527) {
    return $0_1 - $0_1 * ($8 + $2_1)
   }
   $1 = $3 << 3;
   $0_1 = HEAPF64[$1 + 68128 >> 3] - ($0_1 * ($8 + $2_1) - HEAPF64[$1 + 68160 >> 3] - $0_1);
   $4_1 = 0;
   $0_1 = ($4_1 | 0) >= ($5_1 | 0) & 0 | ($5_1 | 0) < ($4_1 | 0) ? -$0_1 : $0_1;
  }
  return $0_1;
 }

 function $31($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0.0, $7 = 0.0, $8 = 0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $3 = wasm2js_scratch_load_i32(1) | 0;
  $9_1 = wasm2js_scratch_load_i32(0) | 0;
  $8 = $9_1 + 0 | 0;
  $11_1 = $3;
  $2_1 = $3 - 1072562176 | 0;
  $3 = $8;
  $4_1 = 198911;
  $2_1 = $5_1 >>> 0 > $3 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  if (!(($4_1 | 0) == ($2_1 | 0) & 0 | $2_1 >>> 0 > $4_1 >>> 0)) {
   $0_1 = $0_1 + -1.0;
   $7 = $0_1 * 134217728.0;
   $7 = $0_1 + $7 - $7;
   $12_1 = $7 * $7 * -.5;
   $13_1 = $0_1 + $12_1;
   $10_1 = $0_1 * $0_1;
   $6 = $0_1 * $10_1;
   return $13_1 + ($6 * ($6 * ($6 * ($6 * -.08328363062289341 + ($10_1 * .09181994006195467 + ($0_1 * -.10000486757818193 + .11110712032936046))) + ($10_1 * -.12499997863982555 + ($0_1 * .14285715076560868 + -.16666666669929706))) + ($10_1 * .19999999999320328 + ($0_1 * -.24999999999998432 + .3333333333333352))) + (($0_1 - $7) * -.5 * ($0_1 + $7) + ($12_1 + ($0_1 - $13_1))));
  }
  $3 = $11_1;
  $5_1 = $9_1;
  $4_1 = 48;
  $1 = $4_1 & 31;
  if (($4_1 & 63) >>> 0 >= 32) {
   $1 = $3 >>> $1 | 0
  } else {
   $1 = ((1 << $1) - 1 & $3) << 32 - $1 | $5_1 >>> $1
  }
  label$2 : {
   if ($1 - 32752 >>> 0 <= 4294934559) {
    $6 = -infinity;
    if ($0_1 == 0.0) {
     break label$2
    }
    if (!(($9_1 | 0) != 0 | ($11_1 | 0) != 2146435072)) {
     return $0_1
    }
    $2_1 = 0;
    if (!(!(($11_1 | 0) <= ($2_1 | 0) & 0 | ($2_1 | 0) > ($3 | 0)) & ($1 & 32752) != 32752)) {
     $0_1 = $0_1 - $0_1;
     return $0_1 / $0_1;
    }
    wasm2js_scratch_store_f64(+($0_1 * 4503599627370496.0));
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $1 = (wasm2js_scratch_load_i32(0) | 0) + 0 | 0;
    $8 = $4_1 - 54525952 | 0;
    $9_1 = $1;
    $11_1 = $1 >>> 0 < $2_1 >>> 0 ? $8 + 1 | 0 : $8;
   }
   $1 = $11_1 - 1072037888 | 0;
   $2_1 = 0;
   $3 = $2_1 + $9_1 | 0;
   $1 = $3 >>> 0 < $2_1 >>> 0 ? $1 + 1 | 0 : $1;
   $8 = $3;
   $4_1 = $3;
   $3 = $1;
   $8 = $4_1;
   $2_1 = 52;
   $5_1 = $2_1 & 31;
   if (($2_1 & 63) >>> 0 >= 32) {
    $4_1 = $1 >> 31;
    $1 = $1 >> $5_1;
   } else {
    $4_1 = $1 >> $5_1;
    $1 = ((1 << $5_1) - 1 & $1) << 32 - $5_1 | $8 >>> $5_1;
   }
   $10_1 = +($1 >>> 0) + +($4_1 | 0) * 4294967296.0;
   $0_1 = $10_1 * .6931471805598903;
   $4_1 = $3;
   $1 = $8;
   $2_1 = 45;
   $5_1 = $2_1 & 31;
   if (($2_1 & 63) >>> 0 >= 32) {
    $1 = $4_1 >>> $5_1 | 0
   } else {
    $1 = ((1 << $5_1) - 1 & $4_1) << 32 - $5_1 | $1 >>> $5_1
   }
   $1 = ($1 & 127) << 4;
   $6 = $0_1 + HEAPF64[$1 + 71256 >> 3];
   $8 = $9_1;
   $2_1 = 0;
   $9_1 = $9_1 - $2_1 | 0;
   $0_1 = HEAPF64[$1 + 71248 >> 3];
   $3 = $11_1 - (($3 & -1048576) + ($2_1 >>> 0 > $8 >>> 0) | 0) | 0;
   wasm2js_scratch_store_i32(0, $9_1 | 0);
   wasm2js_scratch_store_i32(1, $3 | 0);
   $0_1 = $0_1 * (+wasm2js_scratch_load_f64() - HEAPF64[$1 + 73296 >> 3] - HEAPF64[$1 + 73304 >> 3]);
   $12_1 = $6 + $0_1;
   $7 = $0_1 * $0_1;
   $6 = $12_1 + ($0_1 * $7 * ($7 * ($0_1 * -.16667054827627667 + .20000304511814496) + ($0_1 * -.2499999999622955 + .33333333331825593)) + ($7 * -.5000000000000001 + ($10_1 * 5.497923018708371e-14 + ($0_1 + ($6 - $12_1)))));
  }
  return $6;
 }

 function $32($0_1) {
  var $1 = 0.0, $2_1 = 0, $3 = 0, $4_1 = 0;
  $1 = Math_abs($0_1);
  wasm2js_scratch_store_f64(+$1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  wasm2js_scratch_load_i32(0) | 0;
  $3 = $2_1;
  $4_1 = 1071748075;
  label$1 : {
   if (!(($3 | 0) == ($4_1 | 0) & 0 | $3 >>> 0 < $4_1 >>> 0)) {
    $2_1 = 1077149697;
    if (!(($3 | 0) == ($2_1 | 0) & 0 | $2_1 >>> 0 > $3 >>> 0)) {
     $1 = -0.0 / $1 + 1.0;
     break label$1;
    }
    $1 = 1.0 - 2.0 / ($60($1 + $1) + 2.0);
    break label$1;
   }
   $2_1 = 1070618799;
   if (!(($3 | 0) == ($2_1 | 0) & 0 | $3 >>> 0 < $2_1 >>> 0)) {
    $1 = $60($1 + $1);
    $1 = $1 / ($1 + 2.0);
    break label$1;
   }
   $2_1 = 1048576;
   if (($2_1 | 0) == ($3 | 0) & 0 | $2_1 >>> 0 > $3 >>> 0) {
    break label$1
   }
   $1 = $60($1 * -2.0);
   $1 = -$1 / ($1 + 2.0);
  }
  wasm2js_scratch_store_f64(+$0_1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  $0_1 = -$1;
  $3 = wasm2js_scratch_load_i32(0) >>> 0 < 0;
  $4_1 = 0;
  return $3 & ($4_1 | 0) >= ($2_1 | 0) | ($2_1 | 0) < ($4_1 | 0) ? $0_1 : $1;
 }

 function $33($0_1, $1) {
  var $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0;
  $2_1 = global$0 - 208 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 204 >> 2] = $1;
  HEAP32[$2_1 + 192 >> 2] = 0;
  HEAP32[$2_1 + 196 >> 2] = 0;
  HEAP32[$2_1 + 184 >> 2] = 0;
  HEAP32[$2_1 + 188 >> 2] = 0;
  HEAP32[$2_1 + 176 >> 2] = 0;
  HEAP32[$2_1 + 180 >> 2] = 0;
  HEAP32[$2_1 + 168 >> 2] = 0;
  HEAP32[$2_1 + 172 >> 2] = 0;
  HEAP32[$2_1 + 160 >> 2] = 0;
  HEAP32[$2_1 + 164 >> 2] = 0;
  HEAP32[$2_1 + 200 >> 2] = $1;
  label$1 : {
   if (($45(0, $0_1, $2_1 + 200 | 0, $2_1 + 80 | 0, $2_1 + 160 | 0) | 0) < 0) {
    break label$1
   }
   if (HEAP32[20435] < 0) {
    $1 = 0
   } else {
    $1 = $40()
   }
   $7 = !$1;
   $3 = HEAP32[20418];
   HEAP32[20418] = $3 & -33;
   label$5 : {
    label$6 : {
     $4_1 = HEAP32[20429];
     label$7 : {
      label$8 : {
       if (!$4_1) {
        $4_1 = 80;
        HEAP32[20429] = 80;
        HEAP32[20424] = 0;
        HEAP32[20422] = 0;
        HEAP32[20423] = 0;
        $5_1 = HEAP32[20428];
        HEAP32[20428] = $2_1;
        break label$8;
       }
       if (HEAP32[20422]) {
        break label$7
       }
      }
      $1 = -1;
      $6 = HEAP32[20434];
      HEAP32[20434] = $6 - 1 | $6;
      if ($3 & 8) {
       break label$6
      }
      HEAP32[20419] = 0;
      HEAP32[20420] = 0;
      $1 = HEAP32[20428];
      HEAP32[20424] = $1;
      HEAP32[20423] = $1;
      HEAP32[20422] = $1 + $4_1;
     }
     $1 = $45(81672, $0_1, $2_1 + 200 | 0, $2_1 + 80 | 0, $2_1 + 160 | 0);
     break label$5;
    }
    HEAP32[20418] = $3 | 32;
   }
   $0_1 = $3 & 32;
   if ($5_1) {
    FUNCTION_TABLE[HEAP32[20426]](81672, 0, 0) | 0;
    HEAP32[20429] = 0;
    HEAP32[20428] = $5_1;
    HEAP32[20424] = 0;
    HEAP32[20422] = 0;
    HEAP32[20423] = 0;
    $1 = 0;
   }
   HEAP32[20418] = $0_1 | HEAP32[20418];
   if ($7) {
    break label$1
   }
   while (1) {
    $0_1 = HEAP32[20435];
    $1 = HEAP32[20435];
    HEAP32[20435] = ($1 | 0) == ($0_1 | 0) ? 0 : $0_1;
    if (($0_1 | 0) != ($1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $2_1 + 208 | 0;
 }

 function $34($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  $9_1 = HEAP32[249960];
  if (!$9_1) {
   $1 = HEAP32[250072];
   if (!$1) {
    HEAP32[250074] = 65536;
    HEAP32[250075] = -1;
    HEAP32[250076] = -1;
    HEAP32[250073] = 65536;
    $1 = $11_1 + 8 & -16 ^ 1431655768;
    HEAP32[250072] = $1;
    HEAP32[250077] = 0;
    HEAP32[250065] = 0;
   }
   HEAP32[250066] = 1000320;
   HEAP32[249958] = 1000320;
   HEAP32[249963] = $1;
   HEAP32[249967] = 999856;
   HEAP32[249962] = -1;
   HEAP32[249969] = 999864;
   HEAP32[249966] = 999856;
   HEAP32[249971] = 999872;
   HEAP32[249968] = 999864;
   HEAP32[249973] = 999880;
   HEAP32[249970] = 999872;
   HEAP32[249975] = 999888;
   HEAP32[249972] = 999880;
   HEAP32[249977] = 999896;
   HEAP32[249974] = 999888;
   HEAP32[249979] = 999904;
   HEAP32[249976] = 999896;
   HEAP32[250067] = 3193984;
   HEAP32[250063] = 3193984;
   HEAP32[250062] = 3193984;
   HEAP32[249981] = 999912;
   HEAP32[249978] = 999904;
   HEAP32[249980] = 999912;
   HEAP32[249983] = 999920;
   HEAP32[249982] = 999920;
   HEAP32[249985] = 999928;
   HEAP32[249984] = 999928;
   HEAP32[249987] = 999936;
   HEAP32[249986] = 999936;
   HEAP32[249989] = 999944;
   HEAP32[249988] = 999944;
   HEAP32[249991] = 999952;
   HEAP32[249990] = 999952;
   HEAP32[249993] = 999960;
   HEAP32[249992] = 999960;
   HEAP32[249995] = 999968;
   HEAP32[249994] = 999968;
   HEAP32[249997] = 999976;
   HEAP32[249999] = 999984;
   HEAP32[249996] = 999976;
   HEAP32[250001] = 999992;
   HEAP32[249998] = 999984;
   HEAP32[250003] = 1e6;
   HEAP32[25e4] = 999992;
   HEAP32[250005] = 1000008;
   HEAP32[250002] = 1e6;
   HEAP32[250007] = 1000016;
   HEAP32[250004] = 1000008;
   HEAP32[250009] = 1000024;
   HEAP32[250006] = 1000016;
   HEAP32[250011] = 1000032;
   HEAP32[250008] = 1000024;
   HEAP32[250013] = 1000040;
   HEAP32[250010] = 1000032;
   HEAP32[250015] = 1000048;
   HEAP32[250012] = 1000040;
   HEAP32[250017] = 1000056;
   HEAP32[250014] = 1000048;
   HEAP32[250019] = 1000064;
   HEAP32[250016] = 1000056;
   HEAP32[250021] = 1000072;
   HEAP32[250018] = 1000064;
   HEAP32[250023] = 1000080;
   HEAP32[250020] = 1000072;
   HEAP32[250025] = 1000088;
   HEAP32[250022] = 1000080;
   HEAP32[250027] = 1000096;
   HEAP32[250024] = 1000088;
   HEAP32[250029] = 1000104;
   HEAP32[250026] = 1000096;
   HEAP32[250028] = 1000104;
   $9_1 = 1000328;
   HEAP32[249960] = $9_1;
   HEAP32[249957] = 3193920;
   HEAP32[250083] = 3193921;
   HEAP32[1048563] = 56;
   HEAP32[249961] = HEAP32[250076];
  }
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        label$7 : {
         label$8 : {
          label$11 : {
           label$12 : {
            label$13 : {
             label$14 : {
              label$15 : {
               label$16 : {
                label$17 : {
                 if ($0_1 >>> 0 <= 236) {
                  $6 = HEAP32[249954];
                  $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 19 & 496;
                  $1 = $5_1 >>> 3 | 0;
                  $0_1 = $6 >>> $1 | 0;
                  if ($0_1 & 3) {
                   $2_1 = ($1 | $0_1 & 1) ^ 1;
                   $1 = $2_1 << 3;
                   $0_1 = $1 + 999856 | 0;
                   $5_1 = HEAP32[$1 + 999864 >> 2];
                   $3 = HEAP32[$5_1 + 8 >> 2];
                   label$20 : {
                    if (($0_1 | 0) == ($3 | 0)) {
                     HEAP32[249954] = __wasm_rotl_i32($2_1) & $6;
                     break label$20;
                    }
                    HEAP32[$0_1 + 8 >> 2] = $3;
                    HEAP32[$3 + 12 >> 2] = $0_1;
                   }
                   $0_1 = $5_1 + 8 | 0;
                   HEAP32[$5_1 + 4 >> 2] = $1 | 3;
                   $1 = $1 + $5_1 | 0;
                   HEAP32[$1 + 4 >> 2] = HEAP32[$1 + 4 >> 2] | 1;
                   break label$1;
                  }
                  $8 = HEAP32[249956];
                  if ($8 >>> 0 >= $5_1 >>> 0) {
                   break label$17
                  }
                  if ($0_1) {
                   $3 = $0_1 << $1;
                   $0_1 = 2 << $1;
                   $4_1 = __wasm_ctz_i32($3 & ($0_1 | 0 - $0_1));
                   $1 = $4_1 << 3;
                   $3 = $1 + 999856 | 0;
                   $0_1 = HEAP32[$1 + 999864 >> 2];
                   $2_1 = HEAP32[$0_1 + 8 >> 2];
                   label$23 : {
                    if (($3 | 0) == ($2_1 | 0)) {
                     $6 = __wasm_rotl_i32($4_1) & $6;
                     HEAP32[249954] = $6;
                     break label$23;
                    }
                    HEAP32[$3 + 8 >> 2] = $2_1;
                    HEAP32[$2_1 + 12 >> 2] = $3;
                   }
                   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
                   $3 = $1 - $5_1 | 0;
                   HEAP32[$0_1 + $1 >> 2] = $3;
                   $2_1 = $0_1 + $5_1 | 0;
                   HEAP32[$2_1 + 4 >> 2] = $3 | 1;
                   if ($8) {
                    $5_1 = ($8 & -8) + 999856 | 0;
                    $1 = HEAP32[249959];
                    $4_1 = 1 << ($8 >>> 3);
                    label$26 : {
                     if (!($4_1 & $6)) {
                      HEAP32[249954] = $4_1 | $6;
                      $4_1 = $5_1;
                      break label$26;
                     }
                     $4_1 = HEAP32[$5_1 + 8 >> 2];
                    }
                    HEAP32[$4_1 + 12 >> 2] = $1;
                    HEAP32[$5_1 + 8 >> 2] = $1;
                    HEAP32[$1 + 12 >> 2] = $5_1;
                    HEAP32[$1 + 8 >> 2] = $4_1;
                   }
                   $0_1 = $0_1 + 8 | 0;
                   HEAP32[249959] = $2_1;
                   HEAP32[249956] = $3;
                   break label$1;
                  }
                  $10_1 = HEAP32[249955];
                  if (!$10_1) {
                   break label$17
                  }
                  $3 = HEAP32[(__wasm_ctz_i32($10_1) << 2) + 1000120 >> 2];
                  $1 = (HEAP32[$3 + 4 >> 2] & -8) - $5_1 | 0;
                  $2_1 = $3;
                  while (1) {
                   label$28 : {
                    $0_1 = HEAP32[$3 + 16 >> 2];
                    if (!$0_1) {
                     $0_1 = HEAP32[$3 + 20 >> 2];
                     if (!$0_1) {
                      break label$28
                     }
                    }
                    $3 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
                    $4_1 = $3;
                    $3 = $1 >>> 0 > $3 >>> 0;
                    $1 = $3 ? $4_1 : $1;
                    $2_1 = $3 ? $0_1 : $2_1;
                    $3 = $0_1;
                    continue;
                   }
                   break;
                  };
                  $9_1 = HEAP32[$2_1 + 24 >> 2];
                  $0_1 = HEAP32[$2_1 + 12 >> 2];
                  if (($0_1 | 0) != ($2_1 | 0)) {
                   $3 = HEAP32[$2_1 + 8 >> 2];
                   HEAP32[$3 + 12 >> 2] = $0_1;
                   HEAP32[$0_1 + 8 >> 2] = $3;
                   break label$2;
                  }
                  $3 = HEAP32[$2_1 + 20 >> 2];
                  if ($3) {
                   $4_1 = $2_1 + 20 | 0
                  } else {
                   $3 = HEAP32[$2_1 + 16 >> 2];
                   if (!$3) {
                    break label$16
                   }
                   $4_1 = $2_1 + 16 | 0;
                  }
                  while (1) {
                   $7 = $4_1;
                   $0_1 = $3;
                   $4_1 = $0_1 + 20 | 0;
                   $3 = HEAP32[$0_1 + 20 >> 2];
                   if ($3) {
                    continue
                   }
                   $4_1 = $0_1 + 16 | 0;
                   $3 = HEAP32[$0_1 + 16 >> 2];
                   if ($3) {
                    continue
                   }
                   break;
                  };
                  HEAP32[$7 >> 2] = 0;
                  break label$2;
                 }
                 $5_1 = -1;
                 if ($0_1 >>> 0 > 4294967231) {
                  break label$17
                 }
                 $1 = $0_1 + 19 | 0;
                 $5_1 = $1 & -16;
                 $10_1 = HEAP32[249955];
                 if (!$10_1) {
                  break label$17
                 }
                 $8 = 31;
                 if ($0_1 >>> 0 <= 16777196) {
                  $0_1 = Math_clz32($1 >>> 8 | 0);
                  $8 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
                 }
                 $1 = 0 - $5_1 | 0;
                 $3 = HEAP32[($8 << 2) + 1000120 >> 2];
                 label$36 : {
                  label$37 : {
                   label$38 : {
                    if (!$3) {
                     $0_1 = 0;
                     break label$38;
                    }
                    $0_1 = 0;
                    $2_1 = $5_1 << (($8 | 0) == 31 ? 0 : 25 - ($8 >>> 1 | 0) | 0);
                    while (1) {
                     label$41 : {
                      $6 = (HEAP32[$3 + 4 >> 2] & -8) - $5_1 | 0;
                      if ($1 >>> 0 <= $6 >>> 0) {
                       break label$41
                      }
                      $4_1 = $3;
                      $1 = $6;
                      if ($1) {
                       break label$41
                      }
                      $1 = 0;
                      $0_1 = $3;
                      break label$37;
                     }
                     $6 = HEAP32[$3 + 20 >> 2];
                     $7 = HEAP32[(($2_1 >>> 29 & 4) + $3 | 0) + 16 >> 2];
                     $0_1 = $6 ? (($7 | 0) == ($6 | 0) ? $0_1 : $6) : $0_1;
                     $2_1 = $2_1 << 1;
                     $3 = $7;
                     if ($3) {
                      continue
                     }
                     break;
                    };
                   }
                   if (!($0_1 | $4_1)) {
                    $4_1 = 0;
                    $0_1 = 2 << $8;
                    $0_1 = $10_1 & ($0_1 | 0 - $0_1);
                    if (!$0_1) {
                     break label$17
                    }
                    $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1000120 >> 2];
                   }
                   if (!$0_1) {
                    break label$36
                   }
                  }
                  while (1) {
                   $6 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
                   $2_1 = $1 >>> 0 > $6 >>> 0;
                   $1 = $2_1 ? $6 : $1;
                   $4_1 = $2_1 ? $0_1 : $4_1;
                   $3 = HEAP32[$0_1 + 16 >> 2];
                   if ($3) {
                    $0_1 = $3
                   } else {
                    $0_1 = HEAP32[$0_1 + 20 >> 2]
                   }
                   if ($0_1) {
                    continue
                   }
                   break;
                  };
                 }
                 if (!$4_1) {
                  break label$17
                 }
                 if (HEAP32[249956] - $5_1 >>> 0 <= $1 >>> 0) {
                  break label$17
                 }
                 $7 = HEAP32[$4_1 + 24 >> 2];
                 $0_1 = HEAP32[$4_1 + 12 >> 2];
                 if (($0_1 | 0) != ($4_1 | 0)) {
                  $3 = HEAP32[$4_1 + 8 >> 2];
                  HEAP32[$3 + 12 >> 2] = $0_1;
                  HEAP32[$0_1 + 8 >> 2] = $3;
                  break label$3;
                 }
                 $3 = HEAP32[$4_1 + 20 >> 2];
                 if ($3) {
                  $2_1 = $4_1 + 20 | 0
                 } else {
                  $3 = HEAP32[$4_1 + 16 >> 2];
                  if (!$3) {
                   break label$15
                  }
                  $2_1 = $4_1 + 16 | 0;
                 }
                 while (1) {
                  $6 = $2_1;
                  $0_1 = $3;
                  $2_1 = $0_1 + 20 | 0;
                  $3 = HEAP32[$0_1 + 20 >> 2];
                  if ($3) {
                   continue
                  }
                  $2_1 = $0_1 + 16 | 0;
                  $3 = HEAP32[$0_1 + 16 >> 2];
                  if ($3) {
                   continue
                  }
                  break;
                 };
                 HEAP32[$6 >> 2] = 0;
                 break label$3;
                }
                $0_1 = HEAP32[249956];
                if ($0_1 >>> 0 >= $5_1 >>> 0) {
                 $1 = HEAP32[249959];
                 $3 = $0_1 - $5_1 | 0;
                 label$50 : {
                  if ($3 >>> 0 >= 16) {
                   $2_1 = $1 + $5_1 | 0;
                   HEAP32[$2_1 + 4 >> 2] = $3 | 1;
                   HEAP32[$0_1 + $1 >> 2] = $3;
                   HEAP32[$1 + 4 >> 2] = $5_1 | 3;
                   break label$50;
                  }
                  HEAP32[$1 + 4 >> 2] = $0_1 | 3;
                  $0_1 = $0_1 + $1 | 0;
                  HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
                  $3 = 0;
                  $2_1 = 0;
                 }
                 HEAP32[249956] = $3;
                 HEAP32[249959] = $2_1;
                 $0_1 = $1 + 8 | 0;
                 break label$1;
                }
                $3 = HEAP32[249957];
                if ($3 >>> 0 > $5_1 >>> 0) {
                 $0_1 = $5_1 + $9_1 | 0;
                 $1 = $3 - $5_1 | 0;
                 HEAP32[$0_1 + 4 >> 2] = $1 | 1;
                 HEAP32[249960] = $0_1;
                 HEAP32[249957] = $1;
                 HEAP32[$9_1 + 4 >> 2] = $5_1 | 3;
                 $0_1 = $9_1 + 8 | 0;
                 break label$1;
                }
                $0_1 = 0;
                if (HEAP32[250072]) {
                 $1 = HEAP32[250074]
                } else {
                 HEAP32[250074] = 65536;
                 HEAP32[250075] = -1;
                 HEAP32[250076] = -1;
                 HEAP32[250073] = 65536;
                 HEAP32[250072] = $11_1 + 12 & -16 ^ 1431655768;
                 HEAP32[250077] = 0;
                 HEAP32[250065] = 0;
                 $1 = 65536;
                }
                $7 = $5_1 + 71 | 0;
                $2_1 = $1 + $7 | 0;
                $6 = 0 - $1 | 0;
                $4_1 = $2_1 & $6;
                if ($4_1 >>> 0 <= $5_1 >>> 0) {
                 HEAP32[250078] = 48;
                 break label$1;
                }
                label$56 : {
                 $8 = HEAP32[250064];
                 if (!$8) {
                  break label$56
                 }
                 $0_1 = HEAP32[250062];
                 $1 = $4_1 + $0_1 | 0;
                 if ($1 >>> 0 > $0_1 >>> 0 & $1 >>> 0 <= $8 >>> 0) {
                  break label$56
                 }
                 $0_1 = 0;
                 HEAP32[250078] = 48;
                 break label$1;
                }
                if (HEAPU8[1000260] & 4) {
                 break label$12
                }
                label$58 : {
                 if ($9_1) {
                  $0_1 = 1000264;
                  while (1) {
                   $1 = HEAP32[$0_1 >> 2];
                   if ($9_1 >>> 0 >= $1 >>> 0 & HEAP32[$0_1 + 4 >> 2] + $1 >>> 0 > $9_1 >>> 0) {
                    break label$58
                   }
                   $0_1 = HEAP32[$0_1 + 8 >> 2];
                   if ($0_1) {
                    continue
                   }
                   break;
                  };
                 }
                 $2_1 = __wasm_memory_size() << 16;
                 if (($2_1 | 0) == -1) {
                  break label$13
                 }
                 $6 = $4_1;
                 $0_1 = HEAP32[250073];
                 $1 = $0_1 - 1 | 0;
                 if ($2_1 & $1) {
                  $6 = ($4_1 - $2_1 | 0) + ($1 + $2_1 & 0 - $0_1) | 0
                 }
                 if ($5_1 >>> 0 >= $6 >>> 0) {
                  break label$13
                 }
                 if ($6 >>> 0 > 2147483646) {
                  break label$13
                 }
                 if ($8) {
                  $0_1 = HEAP32[250062];
                  $1 = $6 + $0_1 | 0;
                  if ($1 >>> 0 <= $0_1 >>> 0) {
                   break label$13
                  }
                  if ($1 >>> 0 > $8 >>> 0) {
                   break label$13
                  }
                 }
                 $0_1 = $54($6);
                 if (($2_1 | 0) == ($0_1 | 0)) {
                  break label$11
                 }
                 $2_1 = $0_1;
                 break label$14;
                }
                $6 = $6 & $2_1 - $3;
                if ($6 >>> 0 > 2147483646) {
                 break label$13
                }
                $2_1 = $54($6);
                if (($2_1 | 0) != (HEAP32[$0_1 >> 2] + HEAP32[$0_1 + 4 >> 2] | 0)) {
                 break label$14
                }
                if (($2_1 | 0) == -1) {
                 break label$13
                }
                break label$11;
               }
               $0_1 = 0;
               break label$2;
              }
              $0_1 = 0;
              break label$3;
             }
             label$64 : {
              if ($5_1 + 72 >>> 0 <= $6 >>> 0) {
               break label$64
              }
              if (($2_1 | 0) == -1) {
               break label$64
              }
              $0_1 = HEAP32[250074];
              $0_1 = $0_1 + ($7 - $6 | 0) & 0 - $0_1;
              if ($0_1 >>> 0 > 2147483646) {
               break label$11
              }
              if (($54($0_1) | 0) != -1) {
               $6 = $0_1 + $6 | 0;
               break label$11;
              }
              $54(0 - $6 | 0);
              break label$13;
             }
             if (($2_1 | 0) != -1) {
              break label$11
             }
            }
            HEAP32[250065] = HEAP32[250065] | 4;
           }
           if ($4_1 >>> 0 > 2147483646) {
            break label$5
           }
           $0_1 = $4_1 >>> 16 | 0;
           if ($0_1 << 16 != ($4_1 | 0)) {
            break label$8
           }
           $2_1 = -1;
           $0_1 = abort();
           label$66 : {
            if (($0_1 | 0) == -1) {
             HEAP32[250078] = 48;
             break label$66;
            }
            $2_1 = $0_1 << 16;
           }
           $0_1 = __wasm_memory_size();
           if (($2_1 | 0) == -1) {
            break label$5
           }
           $0_1 = $0_1 << 16;
           if (($0_1 | 0) == -1) {
            break label$5
           }
           if ($0_1 >>> 0 <= $2_1 >>> 0) {
            break label$5
           }
           $6 = $0_1 - $2_1 | 0;
           if ($6 >>> 0 <= $5_1 + 56 >>> 0) {
            break label$5
           }
          }
          $0_1 = $6 + HEAP32[250062] | 0;
          HEAP32[250062] = $0_1;
          if ($0_1 >>> 0 > HEAPU32[250063]) {
           HEAP32[250063] = $0_1
          }
          label$69 : {
           $1 = HEAP32[249960];
           if ($1) {
            $0_1 = 1000264;
            while (1) {
             $3 = HEAP32[$0_1 >> 2];
             $4_1 = HEAP32[$0_1 + 4 >> 2];
             if (($3 + $4_1 | 0) == ($2_1 | 0)) {
              break label$69
             }
             $0_1 = HEAP32[$0_1 + 8 >> 2];
             if ($0_1) {
              continue
             }
             break;
            };
            break label$7;
           }
           $0_1 = HEAP32[249958];
           if (!(!!$0_1 & $0_1 >>> 0 <= $2_1 >>> 0)) {
            HEAP32[249958] = $2_1
           }
           HEAP32[250067] = $6;
           HEAP32[250066] = $2_1;
           HEAP32[249967] = 999856;
           HEAP32[249962] = -1;
           HEAP32[249969] = 999864;
           HEAP32[249966] = 999856;
           HEAP32[249971] = 999872;
           HEAP32[249968] = 999864;
           HEAP32[249973] = 999880;
           HEAP32[249970] = 999872;
           HEAP32[249975] = 999888;
           HEAP32[249972] = 999880;
           HEAP32[249977] = 999896;
           HEAP32[249974] = 999888;
           HEAP32[249979] = 999904;
           HEAP32[249976] = 999896;
           HEAP32[249963] = HEAP32[250072];
           HEAP32[250069] = 0;
           HEAP32[249981] = 999912;
           HEAP32[249978] = 999904;
           HEAP32[249980] = 999912;
           HEAP32[249983] = 999920;
           HEAP32[249982] = 999920;
           HEAP32[249985] = 999928;
           HEAP32[249984] = 999928;
           HEAP32[249987] = 999936;
           HEAP32[249986] = 999936;
           HEAP32[249989] = 999944;
           HEAP32[249988] = 999944;
           HEAP32[249991] = 999952;
           HEAP32[249990] = 999952;
           HEAP32[249993] = 999960;
           HEAP32[249992] = 999960;
           HEAP32[249995] = 999968;
           HEAP32[249994] = 999968;
           HEAP32[249997] = 999976;
           HEAP32[249999] = 999984;
           HEAP32[249996] = 999976;
           HEAP32[250001] = 999992;
           HEAP32[249998] = 999984;
           HEAP32[250003] = 1e6;
           HEAP32[25e4] = 999992;
           HEAP32[250005] = 1000008;
           HEAP32[250002] = 1e6;
           HEAP32[250007] = 1000016;
           HEAP32[250004] = 1000008;
           HEAP32[250009] = 1000024;
           HEAP32[250006] = 1000016;
           HEAP32[250011] = 1000032;
           HEAP32[250008] = 1000024;
           HEAP32[250013] = 1000040;
           HEAP32[250010] = 1000032;
           HEAP32[250015] = 1000048;
           HEAP32[250012] = 1000040;
           HEAP32[250017] = 1000056;
           HEAP32[250014] = 1000048;
           HEAP32[250019] = 1000064;
           HEAP32[250016] = 1000056;
           HEAP32[250021] = 1000072;
           HEAP32[250018] = 1000064;
           HEAP32[250023] = 1000080;
           HEAP32[250020] = 1000072;
           HEAP32[250025] = 1000088;
           HEAP32[250022] = 1000080;
           HEAP32[250027] = 1000096;
           HEAP32[250024] = 1000088;
           HEAP32[250029] = 1000104;
           HEAP32[250026] = 1000096;
           HEAP32[250028] = 1000104;
           $0_1 = -8 - $2_1 & 15;
           $1 = $0_1 + $2_1 | 0;
           HEAP32[249960] = $1;
           $3 = $6 - 56 | 0;
           $0_1 = $3 - $0_1 | 0;
           HEAP32[249957] = $0_1;
           HEAP32[$1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($2_1 + $3 | 0) + 4 >> 2] = 56;
           HEAP32[249961] = HEAP32[250076];
           break label$6;
          }
          if ($1 >>> 0 >= $2_1 >>> 0) {
           break label$7
          }
          if ($1 >>> 0 < $3 >>> 0) {
           break label$7
          }
          if (HEAP32[$0_1 + 12 >> 2] & 8) {
           break label$7
          }
          $3 = -8 - $1 & 15;
          $2_1 = $3 + $1 | 0;
          $7 = $6 + HEAP32[249957] | 0;
          $3 = $7 - $3 | 0;
          HEAP32[$2_1 + 4 >> 2] = $3 | 1;
          HEAP32[$0_1 + 4 >> 2] = $4_1 + $6;
          HEAP32[249961] = HEAP32[250076];
          HEAP32[249957] = $3;
          HEAP32[249960] = $2_1;
          HEAP32[($1 + $7 | 0) + 4 >> 2] = 56;
          break label$6;
         }
         abort();
        }
        if ($2_1 >>> 0 < HEAPU32[249958]) {
         HEAP32[249958] = $2_1
        }
        $3 = $2_1 + $6 | 0;
        $0_1 = 1000264;
        label$75 : {
         while (1) {
          $4_1 = HEAP32[$0_1 >> 2];
          if (($4_1 | 0) != ($3 | 0)) {
           $0_1 = HEAP32[$0_1 + 8 >> 2];
           if ($0_1) {
            continue
           }
           break label$75;
          }
          break;
         };
         if (!(HEAPU8[$0_1 + 12 | 0] & 8)) {
          break label$4
         }
        }
        $0_1 = 1000264;
        while (1) {
         label$78 : {
          $3 = HEAP32[$0_1 >> 2];
          if ($1 >>> 0 >= $3 >>> 0) {
           $3 = HEAP32[$0_1 + 4 >> 2] + $3 | 0;
           if ($3 >>> 0 > $1 >>> 0) {
            break label$78
           }
          }
          $0_1 = HEAP32[$0_1 + 8 >> 2];
          continue;
         }
         break;
        };
        $0_1 = -8 - $2_1 & 15;
        $7 = $0_1 + $2_1 | 0;
        $4_1 = $6 - 56 | 0;
        $0_1 = $4_1 - $0_1 | 0;
        HEAP32[$7 + 4 >> 2] = $0_1 | 1;
        HEAP32[($2_1 + $4_1 | 0) + 4 >> 2] = 56;
        $4_1 = ((55 - $3 & 15) + $3 | 0) - 63 | 0;
        $4_1 = $1 + 16 >>> 0 > $4_1 >>> 0 ? $1 : $4_1;
        HEAP32[$4_1 + 4 >> 2] = 35;
        HEAP32[249961] = HEAP32[250076];
        HEAP32[249957] = $0_1;
        HEAP32[249960] = $7;
        $7 = HEAP32[250069];
        HEAP32[$4_1 + 16 >> 2] = HEAP32[250068];
        HEAP32[$4_1 + 20 >> 2] = $7;
        $0_1 = HEAP32[250067];
        HEAP32[$4_1 + 8 >> 2] = HEAP32[250066];
        HEAP32[$4_1 + 12 >> 2] = $0_1;
        HEAP32[250068] = $4_1 + 8;
        HEAP32[250067] = $6;
        HEAP32[250066] = $2_1;
        HEAP32[250069] = 0;
        $0_1 = $4_1 + 36 | 0;
        while (1) {
         HEAP32[$0_1 >> 2] = 7;
         $0_1 = $0_1 + 4 | 0;
         if ($3 >>> 0 > $0_1 >>> 0) {
          continue
         }
         break;
        };
        if (($1 | 0) == ($4_1 | 0)) {
         break label$6
        }
        HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] & -2;
        $2_1 = $4_1 - $1 | 0;
        HEAP32[$4_1 >> 2] = $2_1;
        HEAP32[$1 + 4 >> 2] = $2_1 | 1;
        label$82 : {
         if ($2_1 >>> 0 <= 255) {
          $0_1 = ($2_1 & 248) + 999856 | 0;
          $3 = HEAP32[249954];
          $2_1 = 1 << ($2_1 >>> 3);
          label$84 : {
           if (!($3 & $2_1)) {
            HEAP32[249954] = $2_1 | $3;
            $3 = $0_1;
            break label$84;
           }
           $3 = HEAP32[$0_1 + 8 >> 2];
          }
          HEAP32[$3 + 12 >> 2] = $1;
          HEAP32[$0_1 + 8 >> 2] = $1;
          $2_1 = 12;
          $4_1 = 8;
          break label$82;
         }
         $0_1 = 31;
         if ($2_1 >>> 0 <= 16777215) {
          $0_1 = Math_clz32($2_1 >>> 8 | 0);
          $0_1 = ($2_1 >>> 38 - $0_1 & 1 | $0_1 << 1) ^ 62;
         }
         HEAP32[$1 + 28 >> 2] = $0_1;
         HEAP32[$1 + 16 >> 2] = 0;
         HEAP32[$1 + 20 >> 2] = 0;
         $3 = ($0_1 << 2) + 1000120 | 0;
         label$87 : {
          $4_1 = HEAP32[249955];
          $6 = 1 << $0_1;
          label$88 : {
           if (!($4_1 & $6)) {
            HEAP32[$3 >> 2] = $1;
            HEAP32[249955] = $4_1 | $6;
            HEAP32[$1 + 24 >> 2] = $3;
            break label$88;
           }
           $0_1 = $2_1 << (($0_1 | 0) == 31 ? 0 : 25 - ($0_1 >>> 1 | 0) | 0);
           $4_1 = HEAP32[$3 >> 2];
           while (1) {
            $3 = $4_1;
            if (($2_1 | 0) == (HEAP32[$3 + 4 >> 2] & -8)) {
             break label$87
            }
            $4_1 = $0_1 >>> 29 | 0;
            $0_1 = $0_1 << 1;
            $6 = ($4_1 & 4) + $3 | 0;
            $4_1 = HEAP32[$6 + 16 >> 2];
            if ($4_1) {
             continue
            }
            break;
           };
           HEAP32[$6 + 16 >> 2] = $1;
           HEAP32[$1 + 24 >> 2] = $3;
          }
          $2_1 = 8;
          $3 = $1;
          $0_1 = $1;
          $4_1 = 12;
          break label$82;
         }
         $0_1 = HEAP32[$3 + 8 >> 2];
         HEAP32[$3 + 8 >> 2] = $1;
         HEAP32[$0_1 + 12 >> 2] = $1;
         HEAP32[$1 + 8 >> 2] = $0_1;
         $0_1 = 0;
         $2_1 = 24;
         $4_1 = 12;
        }
        HEAP32[$4_1 + $1 >> 2] = $3;
        HEAP32[$1 + $2_1 >> 2] = $0_1;
       }
       $0_1 = HEAP32[249957];
       if ($5_1 >>> 0 >= $0_1 >>> 0) {
        break label$5
       }
       $1 = HEAP32[249960];
       $3 = $5_1 + $1 | 0;
       $0_1 = $0_1 - $5_1 | 0;
       HEAP32[$3 + 4 >> 2] = $0_1 | 1;
       HEAP32[249957] = $0_1;
       HEAP32[249960] = $3;
       HEAP32[$1 + 4 >> 2] = $5_1 | 3;
       $0_1 = $1 + 8 | 0;
       break label$1;
      }
      $0_1 = 0;
      HEAP32[250078] = 48;
      break label$1;
     }
     HEAP32[$0_1 >> 2] = $2_1;
     HEAP32[$0_1 + 4 >> 2] = $6 + HEAP32[$0_1 + 4 >> 2];
     $9_1 = (-8 - $2_1 & 15) + $2_1 | 0;
     HEAP32[$9_1 + 4 >> 2] = $5_1 | 3;
     $6 = (-8 - $4_1 & 15) + $4_1 | 0;
     $1 = $5_1 + $9_1 | 0;
     $2_1 = $6 - $1 | 0;
     label$10 : {
      if (($6 | 0) == HEAP32[249960]) {
       HEAP32[249960] = $1;
       $5_1 = $2_1 + HEAP32[249957] | 0;
       HEAP32[249957] = $5_1;
       HEAP32[$1 + 4 >> 2] = $5_1 | 1;
       break label$10;
      }
      if (($6 | 0) == HEAP32[249959]) {
       HEAP32[249959] = $1;
       $5_1 = $2_1 + HEAP32[249956] | 0;
       HEAP32[249956] = $5_1;
       HEAP32[$1 + 4 >> 2] = $5_1 | 1;
       HEAP32[$1 + $5_1 >> 2] = $5_1;
       break label$10;
      }
      $4_1 = HEAP32[$6 + 4 >> 2];
      if (($4_1 & 3) == 1) {
       $8 = $4_1 & -8;
       $5_1 = HEAP32[$6 + 12 >> 2];
       label$51 : {
        if ($4_1 >>> 0 <= 255) {
         $0_1 = HEAP32[$6 + 8 >> 2];
         if (($5_1 | 0) == ($0_1 | 0)) {
          HEAP32[249954] = HEAP32[249954] & __wasm_rotl_i32($4_1 >>> 3 | 0);
          break label$51;
         }
         HEAP32[$5_1 + 8 >> 2] = $0_1;
         HEAP32[$0_1 + 12 >> 2] = $5_1;
         break label$51;
        }
        $7 = HEAP32[$6 + 24 >> 2];
        label$83 : {
         if (($5_1 | 0) != ($6 | 0)) {
          $4_1 = HEAP32[$6 + 8 >> 2];
          HEAP32[$4_1 + 12 >> 2] = $5_1;
          HEAP32[$5_1 + 8 >> 2] = $4_1;
          break label$83;
         }
         label$104 : {
          $4_1 = HEAP32[$6 + 20 >> 2];
          if ($4_1) {
           $0_1 = $6 + 20 | 0
          } else {
           $4_1 = HEAP32[$6 + 16 >> 2];
           if (!$4_1) {
            break label$104
           }
           $0_1 = $6 + 16 | 0;
          }
          while (1) {
           $3 = $0_1;
           $5_1 = $4_1;
           $0_1 = $5_1 + 20 | 0;
           $4_1 = HEAP32[$5_1 + 20 >> 2];
           if ($4_1) {
            continue
           }
           $0_1 = $5_1 + 16 | 0;
           $4_1 = HEAP32[$5_1 + 16 >> 2];
           if ($4_1) {
            continue
           }
           break;
          };
          HEAP32[$3 >> 2] = 0;
          break label$83;
         }
         $5_1 = 0;
        }
        if (!$7) {
         break label$51
        }
        $0_1 = HEAP32[$6 + 28 >> 2];
        $4_1 = $0_1 << 2;
        label$146 : {
         if (($6 | 0) == HEAP32[$4_1 + 1000120 >> 2]) {
          HEAP32[$4_1 + 1000120 >> 2] = $5_1;
          if ($5_1) {
           break label$146
          }
          HEAP32[249955] = HEAP32[249955] & __wasm_rotl_i32($0_1);
          break label$51;
         }
         label$167 : {
          if (HEAP32[$7 + 16 >> 2] == ($6 | 0)) {
           HEAP32[$7 + 16 >> 2] = $5_1;
           break label$167;
          }
          HEAP32[$7 + 20 >> 2] = $5_1;
         }
         if (!$5_1) {
          break label$51
         }
        }
        HEAP32[$5_1 + 24 >> 2] = $7;
        $4_1 = HEAP32[$6 + 16 >> 2];
        if ($4_1) {
         HEAP32[$5_1 + 16 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = $5_1;
        }
        $4_1 = HEAP32[$6 + 20 >> 2];
        if (!$4_1) {
         break label$51
        }
        HEAP32[$5_1 + 20 >> 2] = $4_1;
        HEAP32[$4_1 + 24 >> 2] = $5_1;
       }
       $2_1 = $2_1 + $8 | 0;
       $6 = $6 + $8 | 0;
       $4_1 = HEAP32[$6 + 4 >> 2];
      }
      HEAP32[$6 + 4 >> 2] = $4_1 & -2;
      HEAP32[$1 + $2_1 >> 2] = $2_1;
      HEAP32[$1 + 4 >> 2] = $2_1 | 1;
      if ($2_1 >>> 0 <= 255) {
       $5_1 = ($2_1 & 248) + 999856 | 0;
       $4_1 = HEAP32[249954];
       $2_1 = 1 << ($2_1 >>> 3);
       label$208 : {
        if (!($4_1 & $2_1)) {
         HEAP32[249954] = $2_1 | $4_1;
         $2_1 = $5_1;
         break label$208;
        }
        $2_1 = HEAP32[$5_1 + 8 >> 2];
       }
       HEAP32[$2_1 + 12 >> 2] = $1;
       HEAP32[$5_1 + 8 >> 2] = $1;
       HEAP32[$1 + 12 >> 2] = $5_1;
       HEAP32[$1 + 8 >> 2] = $2_1;
       break label$10;
      }
      $5_1 = 31;
      if ($2_1 >>> 0 <= 16777215) {
       $5_1 = Math_clz32($2_1 >>> 8 | 0);
       $5_1 = ($2_1 >>> 38 - $5_1 & 1 | $5_1 << 1) ^ 62;
      }
      HEAP32[$1 + 28 >> 2] = $5_1;
      HEAP32[$1 + 16 >> 2] = 0;
      HEAP32[$1 + 20 >> 2] = 0;
      $4_1 = ($5_1 << 2) + 1000120 | 0;
      $0_1 = HEAP32[249955];
      $6 = 1 << $5_1;
      if (!($0_1 & $6)) {
       HEAP32[$4_1 >> 2] = $1;
       HEAP32[249955] = $0_1 | $6;
       HEAP32[$1 + 24 >> 2] = $4_1;
       HEAP32[$1 + 8 >> 2] = $1;
       HEAP32[$1 + 12 >> 2] = $1;
       break label$10;
      }
      $5_1 = $2_1 << (($5_1 | 0) == 31 ? 0 : 25 - ($5_1 >>> 1 | 0) | 0);
      $0_1 = HEAP32[$4_1 >> 2];
      label$24 : {
       while (1) {
        $4_1 = $0_1;
        if (($2_1 | 0) == (HEAP32[$0_1 + 4 >> 2] & -8)) {
         break label$24
        }
        $0_1 = $5_1 >>> 29 | 0;
        $5_1 = $5_1 << 1;
        $6 = ($0_1 & 4) + $4_1 | 0;
        $0_1 = HEAP32[$6 + 16 >> 2];
        if ($0_1) {
         continue
        }
        break;
       };
       HEAP32[$6 + 16 >> 2] = $1;
       HEAP32[$1 + 24 >> 2] = $4_1;
       HEAP32[$1 + 12 >> 2] = $1;
       HEAP32[$1 + 8 >> 2] = $1;
       break label$10;
      }
      $5_1 = HEAP32[$4_1 + 8 >> 2];
      HEAP32[$5_1 + 12 >> 2] = $1;
      HEAP32[$4_1 + 8 >> 2] = $1;
      HEAP32[$1 + 24 >> 2] = 0;
      HEAP32[$1 + 12 >> 2] = $4_1;
      HEAP32[$1 + 8 >> 2] = $5_1;
     }
     $0_1 = $9_1 + 8 | 0;
     break label$1;
    }
    label$91 : {
     if (!$7) {
      break label$91
     }
     $2_1 = HEAP32[$4_1 + 28 >> 2];
     $3 = $2_1 << 2;
     label$92 : {
      if (($4_1 | 0) == HEAP32[$3 + 1000120 >> 2]) {
       HEAP32[$3 + 1000120 >> 2] = $0_1;
       if ($0_1) {
        break label$92
       }
       $10_1 = __wasm_rotl_i32($2_1) & $10_1;
       HEAP32[249955] = $10_1;
       break label$91;
      }
      label$94 : {
       if (HEAP32[$7 + 16 >> 2] == ($4_1 | 0)) {
        HEAP32[$7 + 16 >> 2] = $0_1;
        break label$94;
       }
       HEAP32[$7 + 20 >> 2] = $0_1;
      }
      if (!$0_1) {
       break label$91
      }
     }
     HEAP32[$0_1 + 24 >> 2] = $7;
     $3 = HEAP32[$4_1 + 16 >> 2];
     if ($3) {
      HEAP32[$0_1 + 16 >> 2] = $3;
      HEAP32[$3 + 24 >> 2] = $0_1;
     }
     $3 = HEAP32[$4_1 + 20 >> 2];
     if (!$3) {
      break label$91
     }
     HEAP32[$0_1 + 20 >> 2] = $3;
     HEAP32[$3 + 24 >> 2] = $0_1;
    }
    label$97 : {
     if ($1 >>> 0 <= 15) {
      $0_1 = $1 | $5_1;
      HEAP32[$4_1 + 4 >> 2] = $0_1 | 3;
      $0_1 = $0_1 + $4_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
      break label$97;
     }
     $2_1 = $5_1 + $4_1 | 0;
     HEAP32[$2_1 + 4 >> 2] = $1 | 1;
     HEAP32[$4_1 + 4 >> 2] = $5_1 | 3;
     HEAP32[$1 + $2_1 >> 2] = $1;
     if ($1 >>> 0 <= 255) {
      $0_1 = ($1 & 248) + 999856 | 0;
      $5_1 = HEAP32[249954];
      $1 = 1 << ($1 >>> 3);
      label$100 : {
       if (!($5_1 & $1)) {
        HEAP32[249954] = $1 | $5_1;
        $1 = $0_1;
        break label$100;
       }
       $1 = HEAP32[$0_1 + 8 >> 2];
      }
      HEAP32[$1 + 12 >> 2] = $2_1;
      HEAP32[$0_1 + 8 >> 2] = $2_1;
      HEAP32[$2_1 + 12 >> 2] = $0_1;
      HEAP32[$2_1 + 8 >> 2] = $1;
      break label$97;
     }
     $0_1 = 31;
     if ($1 >>> 0 <= 16777215) {
      $0_1 = Math_clz32($1 >>> 8 | 0);
      $0_1 = ($1 >>> 38 - $0_1 & 1 | $0_1 << 1) ^ 62;
     }
     HEAP32[$2_1 + 28 >> 2] = $0_1;
     HEAP32[$2_1 + 16 >> 2] = 0;
     HEAP32[$2_1 + 20 >> 2] = 0;
     $5_1 = ($0_1 << 2) + 1000120 | 0;
     $3 = 1 << $0_1;
     if (!($3 & $10_1)) {
      HEAP32[$5_1 >> 2] = $2_1;
      HEAP32[249955] = $3 | $10_1;
      HEAP32[$2_1 + 24 >> 2] = $5_1;
      HEAP32[$2_1 + 8 >> 2] = $2_1;
      HEAP32[$2_1 + 12 >> 2] = $2_1;
      break label$97;
     }
     $0_1 = $1 << (($0_1 | 0) == 31 ? 0 : 25 - ($0_1 >>> 1 | 0) | 0);
     $3 = HEAP32[$5_1 >> 2];
     label$1049 : {
      while (1) {
       $5_1 = $3;
       if (($1 | 0) == (HEAP32[$5_1 + 4 >> 2] & -8)) {
        break label$1049
       }
       $3 = $0_1 >>> 29 | 0;
       $0_1 = $0_1 << 1;
       $6 = ($3 & 4) + $5_1 | 0;
       $3 = HEAP32[$6 + 16 >> 2];
       if ($3) {
        continue
       }
       break;
      };
      HEAP32[$6 + 16 >> 2] = $2_1;
      HEAP32[$2_1 + 24 >> 2] = $5_1;
      HEAP32[$2_1 + 12 >> 2] = $2_1;
      HEAP32[$2_1 + 8 >> 2] = $2_1;
      break label$97;
     }
     $0_1 = HEAP32[$5_1 + 8 >> 2];
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$5_1 + 8 >> 2] = $2_1;
     HEAP32[$2_1 + 24 >> 2] = 0;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 8 >> 2] = $0_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break label$1;
   }
   label$106 : {
    if (!$9_1) {
     break label$106
    }
    $4_1 = HEAP32[$2_1 + 28 >> 2];
    $3 = $4_1 << 2;
    label$107 : {
     if (($2_1 | 0) == HEAP32[$3 + 1000120 >> 2]) {
      HEAP32[$3 + 1000120 >> 2] = $0_1;
      if ($0_1) {
       break label$107
      }
      HEAP32[249955] = __wasm_rotl_i32($4_1) & $10_1;
      break label$106;
     }
     label$109 : {
      if (HEAP32[$9_1 + 16 >> 2] == ($2_1 | 0)) {
       HEAP32[$9_1 + 16 >> 2] = $0_1;
       break label$109;
      }
      HEAP32[$9_1 + 20 >> 2] = $0_1;
     }
     if (!$0_1) {
      break label$106
     }
    }
    HEAP32[$0_1 + 24 >> 2] = $9_1;
    $3 = HEAP32[$2_1 + 16 >> 2];
    if ($3) {
     HEAP32[$0_1 + 16 >> 2] = $3;
     HEAP32[$3 + 24 >> 2] = $0_1;
    }
    $3 = HEAP32[$2_1 + 20 >> 2];
    if (!$3) {
     break label$106
    }
    HEAP32[$0_1 + 20 >> 2] = $3;
    HEAP32[$3 + 24 >> 2] = $0_1;
   }
   label$112 : {
    if ($1 >>> 0 <= 15) {
     $0_1 = $1 | $5_1;
     HEAP32[$2_1 + 4 >> 2] = $0_1 | 3;
     $0_1 = $0_1 + $2_1 | 0;
     HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
     break label$112;
    }
    $3 = $2_1 + $5_1 | 0;
    HEAP32[$3 + 4 >> 2] = $1 | 1;
    HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
    HEAP32[$1 + $3 >> 2] = $1;
    if ($8) {
     $5_1 = ($8 & -8) + 999856 | 0;
     $0_1 = HEAP32[249959];
     $4_1 = 1 << ($8 >>> 3);
     label$115 : {
      if (!($6 & $4_1)) {
       HEAP32[249954] = $4_1 | $6;
       $4_1 = $5_1;
       break label$115;
      }
      $4_1 = HEAP32[$5_1 + 8 >> 2];
     }
     HEAP32[$4_1 + 12 >> 2] = $0_1;
     HEAP32[$5_1 + 8 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $5_1;
     HEAP32[$0_1 + 8 >> 2] = $4_1;
    }
    HEAP32[249959] = $3;
    HEAP32[249956] = $1;
   }
   $0_1 = $2_1 + 8 | 0;
  }
  global$0 = $11_1 + 16 | 0;
  return $0_1;
 }

 function $36($0_1) {
  var $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0;
  __inlined_func$37 : {
   $3 = $0_1;
   if (!$0_1) {
    break __inlined_func$37
   }
   $2_1 = $3 - 8 | 0;
   $1 = HEAP32[$3 - 4 >> 2];
   $3 = $1 & -8;
   $5_1 = $2_1 + $3 | 0;
   label$2 : {
    if ($1 & 1) {
     break label$2
    }
    if (!($1 & 2)) {
     break __inlined_func$37
    }
    $0_1 = HEAP32[$2_1 >> 2];
    $2_1 = $2_1 - $0_1 | 0;
    if ($2_1 >>> 0 < HEAPU32[249958]) {
     break __inlined_func$37
    }
    $3 = $0_1 + $3 | 0;
    label$3 : {
     label$4 : {
      label$5 : {
       if (($2_1 | 0) != HEAP32[249959]) {
        $1 = HEAP32[$2_1 + 12 >> 2];
        if ($0_1 >>> 0 <= 255) {
         $4_1 = HEAP32[$2_1 + 8 >> 2];
         if (($4_1 | 0) != ($1 | 0)) {
          break label$5
         }
         HEAP32[249954] = HEAP32[249954] & __wasm_rotl_i32($0_1 >>> 3 | 0);
         break label$2;
        }
        $6 = HEAP32[$2_1 + 24 >> 2];
        if (($1 | 0) != ($2_1 | 0)) {
         $0_1 = HEAP32[$2_1 + 8 >> 2];
         HEAP32[$0_1 + 12 >> 2] = $1;
         HEAP32[$1 + 8 >> 2] = $0_1;
         break label$3;
        }
        $0_1 = HEAP32[$2_1 + 20 >> 2];
        if ($0_1) {
         $4_1 = $2_1 + 20 | 0
        } else {
         $0_1 = HEAP32[$2_1 + 16 >> 2];
         if (!$0_1) {
          break label$4
         }
         $4_1 = $2_1 + 16 | 0;
        }
        while (1) {
         $7 = $4_1;
         $1 = $0_1;
         $4_1 = $1 + 20 | 0;
         $0_1 = HEAP32[$1 + 20 >> 2];
         if ($0_1) {
          continue
         }
         $4_1 = $1 + 16 | 0;
         $0_1 = HEAP32[$1 + 16 >> 2];
         if ($0_1) {
          continue
         }
         break;
        };
        HEAP32[$7 >> 2] = 0;
        break label$3;
       }
       $1 = HEAP32[$5_1 + 4 >> 2];
       if (($1 & 3) != 3) {
        break label$2
       }
       HEAP32[$5_1 + 4 >> 2] = $1 & -2;
       HEAP32[249956] = $3;
       HEAP32[$5_1 >> 2] = $3;
       HEAP32[$2_1 + 4 >> 2] = $3 | 1;
       break __inlined_func$37;
      }
      HEAP32[$1 + 8 >> 2] = $4_1;
      HEAP32[$4_1 + 12 >> 2] = $1;
      break label$2;
     }
     $1 = 0;
    }
    if (!$6) {
     break label$2
    }
    $4_1 = HEAP32[$2_1 + 28 >> 2];
    $0_1 = $4_1 << 2;
    label$12 : {
     if (($2_1 | 0) == HEAP32[$0_1 + 1000120 >> 2]) {
      HEAP32[$0_1 + 1000120 >> 2] = $1;
      if ($1) {
       break label$12
      }
      HEAP32[249955] = HEAP32[249955] & __wasm_rotl_i32($4_1);
      break label$2;
     }
     label$14 : {
      if (HEAP32[$6 + 16 >> 2] == ($2_1 | 0)) {
       HEAP32[$6 + 16 >> 2] = $1;
       break label$14;
      }
      HEAP32[$6 + 20 >> 2] = $1;
     }
     if (!$1) {
      break label$2
     }
    }
    HEAP32[$1 + 24 >> 2] = $6;
    $0_1 = HEAP32[$2_1 + 16 >> 2];
    if ($0_1) {
     HEAP32[$1 + 16 >> 2] = $0_1;
     HEAP32[$0_1 + 24 >> 2] = $1;
    }
    $0_1 = HEAP32[$2_1 + 20 >> 2];
    if (!$0_1) {
     break label$2
    }
    HEAP32[$1 + 20 >> 2] = $0_1;
    HEAP32[$0_1 + 24 >> 2] = $1;
   }
   if ($2_1 >>> 0 >= $5_1 >>> 0) {
    break __inlined_func$37
   }
   $0_1 = HEAP32[$5_1 + 4 >> 2];
   if (!($0_1 & 1)) {
    break __inlined_func$37
   }
   label$17 : {
    label$18 : {
     label$19 : {
      label$20 : {
       if (!($0_1 & 2)) {
        if (($5_1 | 0) == HEAP32[249960]) {
         HEAP32[249960] = $2_1;
         $3 = $3 + HEAP32[249957] | 0;
         HEAP32[249957] = $3;
         HEAP32[$2_1 + 4 >> 2] = $3 | 1;
         if (HEAP32[249959] != ($2_1 | 0)) {
          break __inlined_func$37
         }
         HEAP32[249956] = 0;
         HEAP32[249959] = 0;
         break __inlined_func$37;
        }
        $6 = HEAP32[249959];
        if (($5_1 | 0) == ($6 | 0)) {
         HEAP32[249959] = $2_1;
         $3 = $3 + HEAP32[249956] | 0;
         HEAP32[249956] = $3;
         HEAP32[$2_1 + 4 >> 2] = $3 | 1;
         HEAP32[$2_1 + $3 >> 2] = $3;
         break __inlined_func$37;
        }
        $3 = $3 + ($0_1 & -8) | 0;
        $1 = HEAP32[$5_1 + 12 >> 2];
        if ($0_1 >>> 0 <= 255) {
         $4_1 = HEAP32[$5_1 + 8 >> 2];
         if (($1 | 0) == ($4_1 | 0)) {
          HEAP32[249954] = HEAP32[249954] & __wasm_rotl_i32($0_1 >>> 3 | 0);
          break label$18;
         }
         HEAP32[$1 + 8 >> 2] = $4_1;
         HEAP32[$4_1 + 12 >> 2] = $1;
         break label$18;
        }
        $8 = HEAP32[$5_1 + 24 >> 2];
        if (($1 | 0) != ($5_1 | 0)) {
         $0_1 = HEAP32[$5_1 + 8 >> 2];
         HEAP32[$0_1 + 12 >> 2] = $1;
         HEAP32[$1 + 8 >> 2] = $0_1;
         break label$19;
        }
        $0_1 = HEAP32[$5_1 + 20 >> 2];
        if ($0_1) {
         $4_1 = $5_1 + 20 | 0
        } else {
         $0_1 = HEAP32[$5_1 + 16 >> 2];
         if (!$0_1) {
          break label$20
         }
         $4_1 = $5_1 + 16 | 0;
        }
        while (1) {
         $7 = $4_1;
         $1 = $0_1;
         $4_1 = $1 + 20 | 0;
         $0_1 = HEAP32[$1 + 20 >> 2];
         if ($0_1) {
          continue
         }
         $4_1 = $1 + 16 | 0;
         $0_1 = HEAP32[$1 + 16 >> 2];
         if ($0_1) {
          continue
         }
         break;
        };
        HEAP32[$7 >> 2] = 0;
        break label$19;
       }
       HEAP32[$5_1 + 4 >> 2] = $0_1 & -2;
       HEAP32[$2_1 + $3 >> 2] = $3;
       HEAP32[$2_1 + 4 >> 2] = $3 | 1;
       break label$17;
      }
      $1 = 0;
     }
     if (!$8) {
      break label$18
     }
     $4_1 = HEAP32[$5_1 + 28 >> 2];
     $0_1 = $4_1 << 2;
     label$30 : {
      if (($5_1 | 0) == HEAP32[$0_1 + 1000120 >> 2]) {
       HEAP32[$0_1 + 1000120 >> 2] = $1;
       if ($1) {
        break label$30
       }
       HEAP32[249955] = HEAP32[249955] & __wasm_rotl_i32($4_1);
       break label$18;
      }
      label$32 : {
       if (HEAP32[$8 + 16 >> 2] == ($5_1 | 0)) {
        HEAP32[$8 + 16 >> 2] = $1;
        break label$32;
       }
       HEAP32[$8 + 20 >> 2] = $1;
      }
      if (!$1) {
       break label$18
      }
     }
     HEAP32[$1 + 24 >> 2] = $8;
     $0_1 = HEAP32[$5_1 + 16 >> 2];
     if ($0_1) {
      HEAP32[$1 + 16 >> 2] = $0_1;
      HEAP32[$0_1 + 24 >> 2] = $1;
     }
     $0_1 = HEAP32[$5_1 + 20 >> 2];
     if (!$0_1) {
      break label$18
     }
     HEAP32[$1 + 20 >> 2] = $0_1;
     HEAP32[$0_1 + 24 >> 2] = $1;
    }
    HEAP32[$2_1 + $3 >> 2] = $3;
    HEAP32[$2_1 + 4 >> 2] = $3 | 1;
    if (($2_1 | 0) != ($6 | 0)) {
     break label$17
    }
    HEAP32[249956] = $3;
    break __inlined_func$37;
   }
   if ($3 >>> 0 <= 255) {
    $1 = ($3 & 248) + 999856 | 0;
    $0_1 = HEAP32[249954];
    $3 = 1 << ($3 >>> 3);
    label$36 : {
     if (!($0_1 & $3)) {
      HEAP32[249954] = $0_1 | $3;
      $3 = $1;
      break label$36;
     }
     $3 = HEAP32[$1 + 8 >> 2];
    }
    HEAP32[$3 + 12 >> 2] = $2_1;
    HEAP32[$1 + 8 >> 2] = $2_1;
    HEAP32[$2_1 + 12 >> 2] = $1;
    HEAP32[$2_1 + 8 >> 2] = $3;
    break __inlined_func$37;
   }
   $1 = 31;
   if ($3 >>> 0 <= 16777215) {
    $1 = Math_clz32($3 >>> 8 | 0);
    $1 = ($3 >>> 38 - $1 & 1 | $1 << 1) ^ 62;
   }
   HEAP32[$2_1 + 28 >> 2] = $1;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 0;
   $4_1 = ($1 << 2) + 1000120 | 0;
   label$39 : {
    label$40 : {
     $0_1 = HEAP32[249955];
     $5_1 = 1 << $1;
     label$41 : {
      if (!($0_1 & $5_1)) {
       HEAP32[$4_1 >> 2] = $2_1;
       HEAP32[249955] = $0_1 | $5_1;
       $1 = 24;
       $3 = 8;
       break label$41;
      }
      $1 = $3 << (($1 | 0) == 31 ? 0 : 25 - ($1 >>> 1 | 0) | 0);
      $4_1 = HEAP32[$4_1 >> 2];
      while (1) {
       $0_1 = $4_1;
       if (($3 | 0) == (HEAP32[$0_1 + 4 >> 2] & -8)) {
        break label$40
       }
       $4_1 = $1 >>> 29 | 0;
       $1 = $1 << 1;
       $5_1 = ($4_1 & 4) + $0_1 | 0;
       $4_1 = HEAP32[$5_1 + 16 >> 2];
       if ($4_1) {
        continue
       }
       break;
      };
      HEAP32[$5_1 + 16 >> 2] = $2_1;
      $1 = 24;
      $4_1 = $0_1;
      $3 = 8;
     }
     $0_1 = $2_1;
     $7 = $0_1;
     break label$39;
    }
    $4_1 = HEAP32[$0_1 + 8 >> 2];
    HEAP32[$4_1 + 12 >> 2] = $2_1;
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    $3 = 24;
    $1 = 8;
    $7 = 0;
   }
   $5_1 = $7;
   HEAP32[$1 + $2_1 >> 2] = $4_1;
   HEAP32[$2_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + $3 >> 2] = $5_1;
   $2_1 = HEAP32[249962] - 1 | 0;
   HEAP32[249962] = $2_1 ? $2_1 : -1;
  }
 }

 function $38($0_1, $1, $2_1) {
  var $3 = 0, $4_1 = 0, $5_1 = 0;
  if (HEAP32[20435] < 0) {
   $3 = 0
  } else {
   $3 = $40()
  }
  $5_1 = !$3;
  $2_1 = Math_imul($1, $2_1);
  $1 = HEAP32[20422];
  label$3 : {
   label$4 : {
    if ($1) {
     $4_1 = HEAP32[20423];
     break label$4;
    }
    $1 = HEAP32[20434];
    HEAP32[20434] = $1 - 1 | $1;
    $1 = HEAP32[20418];
    if ($1 & 8) {
     HEAP32[20418] = $1 | 32;
     break label$3;
    }
    HEAP32[20419] = 0;
    HEAP32[20420] = 0;
    $4_1 = HEAP32[20428];
    HEAP32[20424] = $4_1;
    HEAP32[20423] = $4_1;
    $1 = HEAP32[20429] + $4_1 | 0;
    HEAP32[20422] = $1;
   }
   if ($2_1 >>> 0 > $1 - $4_1 >>> 0) {
    FUNCTION_TABLE[HEAP32[20426]](81672, $0_1, $2_1) | 0;
    break label$3;
   }
   $1 = 0;
   label$8 : {
    if (!$2_1) {
     break label$8
    }
    if (HEAP32[20436] < 0) {
     break label$8
    }
    $1 = $2_1;
    label$11 : {
     while (1) {
      $3 = $0_1 + $1 | 0;
      if (HEAPU8[$3 - 1 | 0] == 10) {
       break label$11
      }
      $1 = $1 - 1 | 0;
      if ($1) {
       continue
      }
      break;
     };
     $1 = 0;
     break label$8;
    }
    $4_1 = FUNCTION_TABLE[HEAP32[20426]](81672, $0_1, $1) | 0;
    if ($1 >>> 0 > $4_1 >>> 0) {
     break label$3
    }
    $4_1 = HEAP32[20423];
    $0_1 = $3;
    $2_1 = $2_1 - $1 | 0;
   }
   $3 = $2_1;
   if ($3) {
    wasm2js_memory_copy($4_1, $0_1, $3)
   }
   HEAP32[20423] = $3 + HEAP32[20423];
  }
  if (!$5_1) {
   while (1) {
    $0_1 = HEAP32[20435];
    $1 = HEAP32[20435];
    HEAP32[20435] = ($1 | 0) == ($0_1 | 0) ? 0 : $0_1;
    if (($0_1 | 0) != ($1 | 0)) {
     continue
    }
    break;
   }
  }
 }

 function $40() {
  var $0_1 = 0, $1 = 0, $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0;
  $1 = HEAP32[20435];
  if (HEAP32[249917] != 999668) {
   HEAP32[249917] = 999668;
   HEAP32[249930] = 65536;
   HEAP32[249929] = 65536;
   HEAP32[249919] = 999668;
   HEAP32[249918] = 999668;
   HEAP32[249931] = 0;
   HEAP32[249920] = 0;
  }
  $2_1 = global$0 - 16 | 0;
  label$4 : {
   $3 = $1 & -1073741825;
   $1 = HEAP32[249922];
   label$5 : {
    if (($3 | 0) == ($1 | 0)) {
     break label$5
    }
    $0_1 = HEAP32[20435];
    HEAP32[20435] = $0_1 ? $0_1 : $1;
    $5_1 = 1;
    if (!$0_1) {
     break label$5
    }
    $0_1 = HEAP32[20435];
    $4_1 = $1 | 1073741824;
    HEAP32[20435] = $0_1 ? $0_1 : $4_1;
    if (!$0_1) {
     break label$5
    }
    while (1) {
     label$7 : {
      if (!($0_1 & 1073741824)) {
       $3 = $0_1 | 1073741824;
       $1 = HEAP32[20435];
       HEAP32[20435] = ($0_1 | 0) == ($1 | 0) ? $3 : $1;
       $1 = ($0_1 | 0) != ($1 | 0);
       $0_1 = $3;
       if ($1) {
        break label$7
       }
      }
      $1 = -100;
      while (1) {
       if (($0_1 | 0) != HEAP32[20435]) {
        break label$7
       }
       HEAP32[$2_1 + 12 >> 2] = 0;
       if (($0_1 | 0) != HEAP32[20435]) {
        break label$7
       }
       HEAP32[$2_1 + 12 >> 2] = 0;
       if (($0_1 | 0) != HEAP32[20435]) {
        break label$7
       }
       HEAP32[$2_1 + 12 >> 2] = 0;
       if (($0_1 | 0) != HEAP32[20435]) {
        break label$7
       }
       HEAP32[$2_1 + 12 >> 2] = 0;
       $1 = $1 + 4 | 0;
       if ($1) {
        continue
       }
       break;
      };
      if (($0_1 | 0) != HEAP32[20435]) {
       break label$7
      }
      while (1) {
       if (($0_1 | 0) == HEAP32[20435]) {
        break label$4
       }
       if (($0_1 | 0) == HEAP32[20435]) {
        continue
       }
       break;
      };
     }
     $0_1 = HEAP32[20435];
     HEAP32[20435] = $0_1 ? $0_1 : $4_1;
     if ($0_1) {
      continue
     }
     break;
    };
   }
   return $5_1;
  }
  abort();
 }

 function $41($0_1, $1, $2_1) {
  var $3 = 0, $4_1 = 0, $5_1 = 0;
  $3 = HEAP32[$2_1 + 16 >> 2];
  label$1 : {
   if ($3) {
    $4_1 = HEAP32[$2_1 + 20 >> 2];
    break label$1;
   }
   $3 = HEAP32[$2_1 + 64 >> 2];
   HEAP32[$2_1 + 64 >> 2] = $3 - 1 | $3;
   $3 = HEAP32[$2_1 >> 2];
   if ($3 & 8) {
    HEAP32[$2_1 >> 2] = $3 | 32;
    return;
   }
   HEAP32[$2_1 + 4 >> 2] = 0;
   HEAP32[$2_1 + 8 >> 2] = 0;
   $4_1 = HEAP32[$2_1 + 40 >> 2];
   HEAP32[$2_1 + 24 >> 2] = $4_1;
   HEAP32[$2_1 + 20 >> 2] = $4_1;
   $3 = HEAP32[$2_1 + 44 >> 2] + $4_1 | 0;
   HEAP32[$2_1 + 16 >> 2] = $3;
  }
  if ($1 >>> 0 > $3 - $4_1 >>> 0) {
   FUNCTION_TABLE[HEAP32[$2_1 + 32 >> 2]]($2_1, $0_1, $1) | 0;
   return;
  }
  label$5 : {
   label$6 : {
    if (HEAP32[$2_1 + 72 >> 2] < 0) {
     $5_1 = $0_1;
     break label$6;
    }
    if (!$1) {
     $5_1 = $0_1;
     break label$6;
    }
    $3 = $1;
    label$9 : {
     while (1) {
      $5_1 = $0_1 + $3 | 0;
      if (HEAPU8[$5_1 - 1 | 0] == 10) {
       break label$9
      }
      $3 = $3 - 1 | 0;
      if ($3) {
       continue
      }
      break;
     };
     $5_1 = $0_1;
     break label$6;
    }
    if (FUNCTION_TABLE[HEAP32[$2_1 + 32 >> 2]]($2_1, $0_1, $3) >>> 0 < $3 >>> 0) {
     break label$5
    }
    $1 = $1 - $3 | 0;
    $4_1 = HEAP32[$2_1 + 20 >> 2];
   }
   if ($1) {
    wasm2js_memory_copy($4_1, $5_1, $1)
   }
   HEAP32[$2_1 + 20 >> 2] = $1 + HEAP32[$2_1 + 20 >> 2];
  }
 }

 function $42($0_1) {
  $0_1 = $0_1 | 0;
  $0_1 = fimport$0(HEAP32[$0_1 + 56 >> 2]) & 65535;
  if (!$0_1) {
   return 0
  }
  HEAP32[250078] = $0_1;
  return -1;
 }

 function $43($0_1, $1, $2_1) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  $2_1 = $2_1 | 0;
  var $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0, $9_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 8 >> 2] = $1;
  $3 = HEAP32[$0_1 + 24 >> 2];
  HEAP32[$4_1 >> 2] = $3;
  $5_1 = HEAP32[$0_1 + 20 >> 2];
  $1 = ($5_1 | 0) == ($3 | 0);
  $6 = $1 ? 1 : 2;
  $1 = $1 ? $4_1 | 8 : $4_1;
  $3 = $5_1 - $3 | 0;
  HEAP32[$4_1 + 4 >> 2] = $3;
  $7 = $2_1 + $3 | 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      while (1) {
       if (($6 | 0) < 0) {
        break label$4
       }
       $3 = HEAP32[$0_1 + 56 >> 2];
       HEAP32[$4_1 + 28 >> 2] = 0;
       $3 = fimport$2($3 | 0, $1 | 0, $6 | 0, $4_1 + 28 | 0) & 65535;
       if (!$3) {
        $3 = HEAP32[$4_1 + 28 >> 2];
        if (($3 | 0) == ($7 | 0)) {
         break label$3
        }
        if (($3 | 0) < 0) {
         break label$2
        }
        $8 = HEAP32[$1 + 4 >> 2];
        $5_1 = $8 >>> 0 < $3 >>> 0;
        $9_1 = ($5_1 ? 8 : 0) + $1 | 0;
        $8 = $3 - ($5_1 ? $8 : 0) | 0;
        HEAP32[$9_1 >> 2] = $8 + HEAP32[$9_1 >> 2];
        $1 = ($5_1 ? 12 : 4) + $1 | 0;
        HEAP32[$1 >> 2] = HEAP32[$1 >> 2] - $8;
        $7 = $7 - $3 | 0;
        $6 = $6 - $5_1 | 0;
        $1 = $9_1;
        continue;
       }
       break;
      };
      HEAP32[250078] = $3;
      if (($7 | 0) == -1) {
       break label$3
      }
      break label$2;
     }
     HEAP32[250078] = 28;
     if (($7 | 0) != -1) {
      break label$2
     }
    }
    $1 = HEAP32[$0_1 + 40 >> 2];
    HEAP32[$0_1 + 24 >> 2] = $1;
    HEAP32[$0_1 + 20 >> 2] = $1;
    HEAP32[$0_1 + 16 >> 2] = HEAP32[$0_1 + 44 >> 2] + $1;
    $0_1 = $2_1;
    break label$1;
   }
   HEAP32[$0_1 + 24 >> 2] = 0;
   HEAP32[$0_1 + 16 >> 2] = 0;
   HEAP32[$0_1 + 20 >> 2] = 0;
   HEAP32[$0_1 >> 2] = HEAP32[$0_1 >> 2] | 32;
   $0_1 = 0;
   if (($6 | 0) == 2) {
    break label$1
   }
   $0_1 = $2_1 - HEAP32[$1 + 4 >> 2] | 0;
  }
  $3 = $0_1;
  global$0 = $4_1 + 32 | 0;
  return $3 | 0;
 }

 function $44($0_1, $1, $2_1, $3) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  $2_1 = $2_1 | 0;
  $3 = $3 | 0;
  var $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3 = legalimport$fimport$1(HEAP32[$0_1 + 56 >> 2], $1 | 0, $2_1 | 0, $3 & 255, $4_1 + 8 | 0) & 65535;
  label$1 : {
   if ($3) {
    HEAP32[250078] = ($3 | 0) == 76 ? 70 : $3;
    $2_1 = -1;
    $1 = -1;
    break label$1;
   }
   $2_1 = HEAP32[$4_1 + 12 >> 2];
   $1 = HEAP32[$4_1 + 8 >> 2];
  }
  global$0 = $4_1 + 16 | 0;
  i64toi32_i32$HIGH_BITS = $2_1;
  return $1 | 0;
 }

 function $45($0_1, $1, $2_1, $3, $4_1) {
  var $5_1 = 0, $6 = 0, $7 = 0, $8 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0, $18 = 0, $19_1 = 0, $20 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28 = 0, $29 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35 = 0, $36_1 = 0, $37 = 0, $38_1 = 0, $39 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0;
  $8 = global$0 - 864 | 0;
  global$0 = $8;
  $37 = $8 + 44 | 0;
  $38_1 = -574 - $8 | 0;
  $39 = $8 + 41 | 0;
  $40_1 = $8 + 39 | 0;
  $41_1 = $8 + 575 | 0;
  $35 = $8 + 576 | 9;
  $36_1 = $8 + 574 | 0;
  $31_1 = $8 + 576 | 0;
  $29 = $8 + 40 | 0;
  label$1 : {
   label$2 : {
    label$3 : while (1) {
     $5_1 = 0;
     label$5 : while (1) {
      label$4 : {
       $6 = $1;
       if (($23_1 ^ 2147483647) < ($5_1 | 0)) {
        break label$4
       }
       $23_1 = $5_1 + $23_1 | 0;
       label$6 : {
        label$7 : {
         label$8 : {
          label$9 : {
           label$10 : {
            label$11 : {
             label$12 : {
              $5_1 = HEAPU8[$6 | 0];
              if ($5_1) {
               while (1) {
                label$15 : {
                 $5_1 = $5_1 & 255;
                 label$16 : {
                  if ($5_1) {
                   if (($5_1 | 0) != 37) {
                    break label$15
                   }
                   $5_1 = $1;
                   while (1) {
                    if (HEAPU8[$1 + 1 | 0] != 37) {
                     break label$16
                    }
                    $5_1 = $5_1 + 1 | 0;
                    $1 = $1 + 2 | 0;
                    if (HEAPU8[$1 | 0] == 37) {
                     continue
                    }
                    break;
                   };
                   break label$16;
                  }
                  $5_1 = $1;
                 }
                 $5_1 = $5_1 - $6 | 0;
                 $9_1 = $23_1 ^ 2147483647;
                 if (($5_1 | 0) > ($9_1 | 0)) {
                  break label$4
                 }
                 label$19 : {
                  if (!$0_1) {
                   break label$19
                  }
                  if (HEAPU8[$0_1 | 0] & 32) {
                   break label$19
                  }
                  $41($6, $5_1, $0_1);
                 }
                 if ($5_1) {
                  continue label$5
                 }
                 $10_1 = $1 + 1 | 0;
                 $13_1 = -1;
                 $7 = HEAP8[$1 + 1 | 0];
                 $5_1 = $7 - 48 | 0;
                 label$20 : {
                  if ($5_1 >>> 0 > 9) {
                   break label$20
                  }
                  if (HEAPU8[$1 + 2 | 0] != 36) {
                   break label$20
                  }
                  $10_1 = $1 + 3 | 0;
                  $7 = HEAP8[$1 + 3 | 0];
                  $32_1 = 1;
                  $13_1 = $5_1;
                 }
                 $12_1 = 0;
                 $1 = $7 - 32 | 0;
                 label$21 : {
                  if ($1 >>> 0 > 31) {
                   $1 = $10_1;
                   break label$21;
                  }
                  $5_1 = 1 << $1;
                  if (!($5_1 & 75913)) {
                   $1 = $10_1;
                   break label$21;
                  }
                  $1 = $10_1 + 1 | 0;
                  while (1) {
                   $12_1 = $5_1 | $12_1;
                   $7 = HEAP8[$1 | 0];
                   $5_1 = $7 - 32 | 0;
                   if ($5_1 >>> 0 >= 32) {
                    break label$21
                   }
                   $1 = $1 + 1 | 0;
                   $5_1 = 1 << $5_1;
                   if ($5_1 & 75913) {
                    continue
                   }
                   break;
                  };
                  $1 = $1 - 1 | 0;
                 }
                 if (($7 | 0) == 42) {
                  label$26 : {
                   label$27 : {
                    $5_1 = HEAP8[$1 + 1 | 0] - 48 | 0;
                    if ($5_1 >>> 0 > 9) {
                     break label$27
                    }
                    if (HEAPU8[$1 + 2 | 0] != 36) {
                     break label$27
                    }
                    label$28 : {
                     if (!$0_1) {
                      HEAP32[($5_1 << 2) + $4_1 >> 2] = 10;
                      $14_1 = 0;
                      break label$28;
                     }
                     $14_1 = HEAP32[($5_1 << 3) + $3 >> 2];
                    }
                    $1 = $1 + 3 | 0;
                    $32_1 = 1;
                    break label$26;
                   }
                   if ($32_1) {
                    break label$10
                   }
                   $1 = $1 + 1 | 0;
                   if (!$0_1) {
                    $32_1 = 0;
                    $14_1 = 0;
                    $10_1 = HEAPU8[$1 | 0];
                    break label$11;
                   }
                   $5_1 = HEAP32[$2_1 >> 2];
                   HEAP32[$2_1 >> 2] = $5_1 + 4;
                   $14_1 = HEAP32[$5_1 >> 2];
                   $32_1 = 0;
                  }
                  if (($14_1 | 0) >= 0) {
                   break label$12
                  }
                  $14_1 = 0 - $14_1 | 0;
                  $12_1 = $12_1 | 8192;
                  break label$12;
                 }
                 $14_1 = 0;
                 $7 = $7 - 48 | 0;
                 if ($7 >>> 0 > 9) {
                  break label$12
                 }
                 $5_1 = $1;
                 while (1) {
                  if ($14_1 >>> 0 <= 214748364) {
                   $1 = Math_imul($14_1, 10);
                   $11_1 = ($1 ^ 2147483647) >>> 0 < $7 >>> 0;
                   $14_1 = $11_1 ? -1 : $1 + $7 | 0;
                   $10_1 = HEAP8[$5_1 + 1 | 0];
                   $1 = $5_1 + 1 | 0;
                   $5_1 = $1;
                   $7 = $10_1 - 48 | 0;
                   if ($7 >>> 0 < 10) {
                    continue
                   }
                   if ($11_1) {
                    break label$4
                   }
                   break label$11;
                  }
                  $1 = HEAP8[$5_1 + 1 | 0];
                  $14_1 = -1;
                  $5_1 = $5_1 + 1 | 0;
                  $7 = $1 - 48 | 0;
                  if ($7 >>> 0 < 10) {
                   continue
                  }
                  break;
                 };
                 break label$4;
                }
                $1 = $1 + 1 | 0;
                $5_1 = HEAPU8[$1 | 0];
                continue;
               }
              }
              if ($0_1) {
               break label$1
              }
              if (!$32_1) {
               $23_1 = 0;
               break label$1;
              }
              label$34 : {
               $1 = HEAP32[$4_1 + 4 >> 2];
               if (!$1) {
                $1 = 1;
                break label$34;
               }
               $46($3 + 8 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 8 >> 2];
               if (!$1) {
                $1 = 2;
                break label$34;
               }
               $46($3 + 16 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 12 >> 2];
               if (!$1) {
                $1 = 3;
                break label$34;
               }
               $46($3 + 24 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 16 >> 2];
               if (!$1) {
                $1 = 4;
                break label$34;
               }
               $46($3 + 32 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 20 >> 2];
               if (!$1) {
                $1 = 5;
                break label$34;
               }
               $46($3 + 40 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 24 >> 2];
               if (!$1) {
                $1 = 6;
                break label$34;
               }
               $46($3 + 48 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 28 >> 2];
               if (!$1) {
                $1 = 7;
                break label$34;
               }
               $46($3 + 56 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 32 >> 2];
               if (!$1) {
                $1 = 8;
                break label$34;
               }
               $46($3 - -64 | 0, $1, $2_1);
               $1 = HEAP32[$4_1 + 36 >> 2];
               if (!$1) {
                $1 = 9;
                break label$34;
               }
               $46($3 + 72 | 0, $1, $2_1);
               $23_1 = 1;
               break label$1;
              }
              $1 = $1 << 2;
              while (1) {
               if (HEAP32[$1 + $4_1 >> 2]) {
                break label$10
               }
               $1 = $1 + 4 | 0;
               if (($1 | 0) != 40) {
                continue
               }
               break;
              };
              $23_1 = 1;
              break label$1;
             }
             $10_1 = HEAPU8[$1 | 0];
            }
            $5_1 = 0;
            label$45 : {
             if (($10_1 & 255) != 46) {
              $11_1 = -1;
              $20 = 0;
              break label$45;
             }
             $7 = HEAP8[$1 + 1 | 0];
             if (($7 | 0) == 42) {
              label$48 : {
               $7 = HEAP8[$1 + 2 | 0] - 48 | 0;
               if ($7 >>> 0 > 9) {
                break label$48
               }
               if (HEAPU8[$1 + 3 | 0] != 36) {
                break label$48
               }
               if (!$0_1) {
                HEAP32[($7 << 2) + $4_1 >> 2] = 10;
                $11_1 = 0;
                $1 = $1 + 4 | 0;
                $20 = 1;
                break label$45;
               }
               $1 = $1 + 4 | 0;
               $11_1 = HEAP32[($7 << 3) + $3 >> 2];
               $20 = ($11_1 | 0) >= 0;
               break label$45;
              }
              if ($32_1) {
               break label$10
              }
              $1 = $1 + 2 | 0;
              if (!$0_1) {
               $11_1 = 0;
               $20 = 1;
               break label$45;
              }
              $7 = HEAP32[$2_1 >> 2];
              HEAP32[$2_1 >> 2] = $7 + 4;
              $11_1 = HEAP32[$7 >> 2];
              $20 = ($11_1 | 0) >= 0;
              break label$45;
             }
             $1 = $1 + 1 | 0;
             $10_1 = $7 - 48 | 0;
             if ($10_1 >>> 0 > 9) {
              $20 = 1;
              $11_1 = 0;
              break label$45;
             }
             $7 = 0;
             while (1) {
              $11_1 = -1;
              $20 = 1;
              if ($7 >>> 0 <= 214748364) {
               $7 = Math_imul($7, 10);
               $11_1 = ($7 ^ 2147483647) >>> 0 < $10_1 >>> 0 ? -1 : $10_1 + $7 | 0;
              }
              $7 = $11_1;
              $1 = $1 + 1 | 0;
              $10_1 = HEAP8[$1 | 0] - 48 | 0;
              if ($10_1 >>> 0 < 10) {
               continue
              }
              break;
             };
            }
            while (1) {
             $7 = $5_1;
             $10_1 = $1;
             $5_1 = HEAP8[$10_1 | 0];
             if ($5_1 - 123 >>> 0 < 4294967238) {
              break label$10
             }
             $1 = $10_1 + 1 | 0;
             $5_1 = HEAPU8[($5_1 + Math_imul($7, 58) | 0) + 65855 | 0];
             if (($5_1 - 1 & 255) >>> 0 < 8) {
              continue
             }
             break;
            };
            label$55 : {
             if (($5_1 | 0) != 27) {
              if (!$5_1) {
               break label$10
              }
              if (($13_1 | 0) >= 0) {
               if (!$0_1) {
                HEAP32[($13_1 << 2) + $4_1 >> 2] = $5_1;
                continue label$3;
               }
               $18 = ($13_1 << 3) + $3 | 0;
               $5_1 = HEAP32[$18 >> 2];
               $15_1 = HEAP32[$18 + 4 >> 2];
               HEAP32[$8 + 40 >> 2] = $5_1;
               HEAP32[$8 + 44 >> 2] = $15_1;
               break label$55;
              }
              if (!$0_1) {
               $23_1 = 0;
               break label$1;
              }
              $46($8 + 40 | 0, $5_1, $2_1);
              break label$55;
             }
             if (($13_1 | 0) >= 0) {
              break label$10
             }
             $5_1 = 0;
             if (!$0_1) {
              continue
             }
            }
            $16_1 = HEAP32[$0_1 >> 2];
            if ($16_1 & 32) {
             break label$2
            }
            $13_1 = $12_1 & -65537;
            $19_1 = $12_1 & 8192 ? $13_1 : $12_1;
            label$60 : {
             label$61 : {
              label$62 : {
               label$63 : {
                label$64 : {
                 label$65 : {
                  label$66 : {
                   label$67 : {
                    label$68 : {
                     label$69 : {
                      label$70 : {
                       label$71 : {
                        label$72 : {
                         label$73 : {
                          label$74 : {
                           label$75 : {
                            label$76 : {
                             $10_1 = HEAPU8[$10_1 | 0];
                             $5_1 = $10_1 << 24 >> 24;
                             $25_1 = $7 ? (($10_1 & 15) == 3 ? $5_1 & -45 : $5_1) : $5_1;
                             switch ($25_1 - 65 | 0) {
                             case 18:
                              break label$63;
                             case 2:
                              break label$64;
                             case 50:
                              break label$66;
                             case 44:
                              break label$67;
                             case 34:
                              break label$68;
                             case 35:
                             case 40:
                              break label$71;
                             case 46:
                              break label$72;
                             case 23:
                             case 55:
                              break label$73;
                             case 47:
                              break label$74;
                             case 45:
                              break label$75;
                             case 52:
                              break label$76;
                             case 0:
                             case 4:
                             case 5:
                             case 6:
                             case 32:
                             case 36:
                             case 37:
                             case 38:
                              break label$8;
                             default:
                              break label$9;
                             };
                            }
                            $12_1 = 0;
                            $30_1 = HEAP32[$8 + 40 >> 2];
                            $18 = HEAP32[$8 + 44 >> 2];
                            $21_1 = 65536;
                            break label$70;
                           }
                           $5_1 = 0;
                           label$77 : {
                            switch ($7 | 0) {
                            case 0:
                             HEAP32[HEAP32[$8 + 40 >> 2] >> 2] = $23_1;
                             continue;
                            case 1:
                             HEAP32[HEAP32[$8 + 40 >> 2] >> 2] = $23_1;
                             continue;
                            case 2:
                             $15_1 = $23_1;
                             $16_1 = $15_1 >> 31;
                             $6 = $15_1;
                             $15_1 = HEAP32[$8 + 40 >> 2];
                             HEAP32[$15_1 >> 2] = $6;
                             HEAP32[$15_1 + 4 >> 2] = $16_1;
                             continue;
                            case 3:
                             HEAP16[HEAP32[$8 + 40 >> 2] >> 1] = $23_1;
                             continue;
                            case 4:
                             HEAP8[HEAP32[$8 + 40 >> 2]] = $23_1;
                             continue;
                            case 6:
                             HEAP32[HEAP32[$8 + 40 >> 2] >> 2] = $23_1;
                             continue;
                            case 7:
                             break label$77;
                            default:
                             continue;
                            };
                           }
                           $15_1 = $23_1;
                           $16_1 = $15_1 >> 31;
                           $6 = $15_1;
                           $15_1 = HEAP32[$8 + 40 >> 2];
                           HEAP32[$15_1 >> 2] = $6;
                           HEAP32[$15_1 + 4 >> 2] = $16_1;
                           continue;
                          }
                          $11_1 = $11_1 >>> 0 > 8 ? $11_1 : 8;
                          $19_1 = $19_1 | 8;
                          $25_1 = 120;
                         }
                         $12_1 = 0;
                         $21_1 = 65536;
                         $22_1 = HEAP32[$8 + 40 >> 2];
                         $10_1 = HEAP32[$8 + 44 >> 2];
                         if (!($22_1 | $10_1)) {
                          $6 = $29;
                          break label$69;
                         }
                         $5_1 = $25_1 & 32;
                         $6 = $29;
                         while (1) {
                          $6 = $6 - 1 | 0;
                          HEAP8[$6 | 0] = $5_1 | HEAPU8[($22_1 & 15) + 66384 | 0];
                          $22_1 = ($10_1 & 15) << 28 | $22_1 >>> 4;
                          $10_1 = $10_1 >>> 4 | 0;
                          if ($22_1 | $10_1) {
                           continue
                          }
                          break;
                         };
                         if (!($19_1 & 8)) {
                          break label$69
                         }
                         $21_1 = ($25_1 >>> 4 | 0) + 65536 | 0;
                         $12_1 = 2;
                         break label$69;
                        }
                        $6 = $29;
                        $22_1 = HEAP32[$8 + 40 >> 2];
                        $10_1 = HEAP32[$8 + 44 >> 2];
                        if ($22_1 | $10_1) {
                         while (1) {
                          $6 = $6 - 1 | 0;
                          HEAP8[$6 | 0] = $22_1 & 7 | 48;
                          $22_1 = ($10_1 & 7) << 29 | $22_1 >>> 3;
                          $10_1 = $10_1 >>> 3 | 0;
                          if ($22_1 | $10_1) {
                           continue
                          }
                          break;
                         }
                        }
                        $12_1 = 0;
                        $21_1 = 65536;
                        if (!($19_1 & 8)) {
                         break label$69
                        }
                        $5_1 = $39 - $6 | 0;
                        $11_1 = ($5_1 | 0) < ($11_1 | 0) ? $11_1 : $5_1;
                        break label$69;
                       }
                       $15_1 = HEAP32[$8 + 44 >> 2];
                       $18 = $15_1;
                       $30_1 = HEAP32[$8 + 40 >> 2];
                       if (($15_1 | 0) < 0) {
                        $16_1 = $30_1;
                        $30_1 = 0 - $16_1 | 0;
                        HEAP32[$8 + 40 >> 2] = $30_1;
                        $18 = 0 - ((($16_1 | 0) != 0) + $18 | 0) | 0;
                        HEAP32[$8 + 44 >> 2] = $18;
                        $12_1 = 1;
                        $21_1 = 65536;
                        break label$70;
                       }
                       if ($19_1 & 2048) {
                        $12_1 = 1;
                        $21_1 = 65537;
                        break label$70;
                       }
                       $12_1 = $19_1 & 1;
                       $21_1 = $12_1 ? 65538 : 65536;
                      }
                      label$90 : {
                       if (!(($18 | 0) == 1 | $18 >>> 0 > 1)) {
                        $6 = $29;
                        break label$90;
                       }
                       $6 = $29;
                       while (1) {
                        $6 = $6 - 1 | 0;
                        $16_1 = $30_1;
                        $10_1 = $18;
                        $30_1 = __wasm_i64_udiv($16_1, $10_1, 10);
                        $18 = i64toi32_i32$HIGH_BITS;
                        $15_1 = __wasm_i64_mul($30_1, $18, 246);
                        HEAP8[$6 | 0] = $15_1 + $16_1 | 48;
                        if ($10_1 >>> 0 > 9) {
                         continue
                        }
                        break;
                       };
                      }
                      $7 = $30_1;
                      if (!(!$18 & $7 >>> 0 < 10)) {
                       while (1) {
                        $5_1 = $7;
                        $7 = ($5_1 >>> 0) / 10 | 0;
                        $6 = $6 - 1 | 0;
                        HEAP8[$6 | 0] = Math_imul($7, 246) + $5_1 | 48;
                        if ($5_1 >>> 0 > 99) {
                         continue
                        }
                        break;
                       }
                      }
                      if (!$7) {
                       break label$69
                      }
                      $6 = $6 - 1 | 0;
                      HEAP8[$6 | 0] = $7 | 48;
                     }
                     if (($11_1 | 0) < 0 & $20) {
                      break label$4
                     }
                     $13_1 = $20 ? $19_1 & -65537 : $19_1;
                     $18 = HEAP32[$8 + 44 >> 2];
                     $10_1 = $18;
                     label$95 : {
                      $22_1 = HEAP32[$8 + 40 >> 2];
                      if ($22_1 | $10_1) {
                       break label$95
                      }
                      if ($11_1) {
                       break label$95
                      }
                      $11_1 = 0;
                      $6 = $29;
                      $5_1 = $6;
                      break label$6;
                     }
                     $5_1 = !($10_1 | $22_1) + ($29 - $6 | 0) | 0;
                     $11_1 = ($5_1 | 0) < ($11_1 | 0) ? $11_1 : $5_1;
                     $5_1 = $29;
                     break label$6;
                    }
                    $5_1 = HEAPU8[$8 + 40 | 0];
                    break label$7;
                   }
                   if (!HEAP32[249953]) {
                    HEAP32[249953] = 999788
                   }
                   $5_1 = HEAP32[250078];
                   $6 = HEAPU16[(($5_1 >>> 0 > 76 ? 0 : $5_1) << 1) + 67968 >> 1] + 66401 | 0;
                   break label$65;
                  }
                  $5_1 = HEAP32[$8 + 40 >> 2];
                  $6 = $5_1 ? $5_1 : 65691;
                 }
                 $12_1 = 0;
                 $5_1 = $11_1 >>> 0 < 2147483647 ? $11_1 : 2147483647;
                 $15_1 = $5_1;
                 $16_1 = ($5_1 | 0) != 0;
                 __inlined_func$47 : {
                  label$13 : {
                   label$25 : {
                    label$36 : {
                     label$47 : {
                      label$58 : {
                       if (!($6 & 3)) {
                        break label$58
                       }
                       if (!$15_1) {
                        break label$58
                       }
                       if (!HEAPU8[$6 | 0]) {
                        $7 = $6;
                        $10_1 = $15_1;
                        break label$25;
                       }
                       $10_1 = $15_1 - 1 | 0;
                       $16_1 = ($10_1 | 0) != 0;
                       $7 = $6 + 1 | 0;
                       if (!($7 & 3)) {
                        break label$47
                       }
                       if (!$10_1) {
                        break label$47
                       }
                       if (!HEAPU8[$7 | 0]) {
                        break label$25
                       }
                       $10_1 = $15_1 - 2 | 0;
                       $16_1 = ($10_1 | 0) != 0;
                       $7 = $6 + 2 | 0;
                       if (!($7 & 3)) {
                        break label$47
                       }
                       if (!$10_1) {
                        break label$47
                       }
                       if (!HEAPU8[$7 | 0]) {
                        break label$25
                       }
                       $10_1 = $15_1 - 3 | 0;
                       $16_1 = ($10_1 | 0) != 0;
                       $7 = $6 + 3 | 0;
                       if (!($7 & 3)) {
                        break label$47
                       }
                       if (!$10_1) {
                        break label$47
                       }
                       if (!HEAPU8[$7 | 0]) {
                        break label$25
                       }
                       $10_1 = $15_1 - 4 | 0;
                       if ($10_1) {
                        $7 = $6 + 4 | 0;
                        break label$36;
                       }
                       $7 = 0;
                       break __inlined_func$47;
                      }
                      $10_1 = $15_1;
                      $7 = $6;
                     }
                     if (!$16_1) {
                      break label$13
                     }
                    }
                    label$89 : {
                     if (!HEAPU8[$7 | 0]) {
                      break label$89
                     }
                     if ($10_1 >>> 0 < 4) {
                      break label$89
                     }
                     while (1) {
                      $15_1 = HEAP32[$7 >> 2];
                      if (((16843008 - $15_1 | $15_1) & -2139062144) != -2139062144) {
                       break label$25
                      }
                      $7 = $7 + 4 | 0;
                      $10_1 = $10_1 - 4 | 0;
                      if ($10_1 >>> 0 > 3) {
                       continue
                      }
                      break;
                     };
                    }
                    if (!$10_1) {
                     break label$13
                    }
                   }
                   while (1) {
                    if (!HEAPU8[$7 | 0]) {
                     break __inlined_func$47
                    }
                    $7 = $7 + 1 | 0;
                    $10_1 = $10_1 - 1 | 0;
                    if ($10_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $7 = 0;
                 }
                 $7 = $7 ? $7 - $6 | 0 : $5_1;
                 $5_1 = $7 + $6 | 0;
                 $21_1 = 65536;
                 if (($11_1 | 0) >= 0) {
                  $11_1 = $7;
                  break label$6;
                 }
                 if (HEAPU8[$5_1 | 0]) {
                  break label$4
                 }
                 $11_1 = $7;
                 break label$6;
                }
                $22_1 = HEAP32[$8 + 40 >> 2];
                if ($22_1 | HEAP32[$8 + 44 >> 2]) {
                 break label$62
                }
                $5_1 = 0;
                break label$7;
               }
               $7 = HEAP32[$8 + 40 >> 2];
               if ($11_1) {
                break label$61
               }
               $5_1 = 0;
               $48($0_1, 32, $14_1, 0, $19_1);
               break label$60;
              }
              HEAP32[$8 + 12 >> 2] = 0;
              HEAP32[$8 + 8 >> 2] = $22_1;
              HEAP32[$8 + 40 >> 2] = $8 + 8;
              $11_1 = -1;
              $7 = $8 + 8 | 0;
             }
             $5_1 = 0;
             $10_1 = HEAP32[249953];
             $9_1 = $7;
             while (1) {
              label$99 : {
               $6 = HEAP32[$9_1 >> 2];
               if (!$6) {
                break label$99
               }
               label$101 : {
                label$102 : {
                 if ($6 >>> 0 <= 127) {
                  break label$102
                 }
                 if (!$10_1) {
                  HEAP32[249953] = 999788;
                  $10_1 = 999788;
                 }
                 if (!HEAP32[$10_1 >> 2]) {
                  if (($6 & -128) == 57216) {
                   break label$102
                  }
                  HEAP32[250078] = 25;
                  break label$2;
                 }
                 if ($6 >>> 0 <= 2047) {
                  HEAP8[$8 + 5 | 0] = $6 & 63 | 128;
                  HEAP8[$8 + 4 | 0] = $6 >>> 6 | 192;
                  $6 = 2;
                  break label$101;
                 }
                 if (!(($6 & -8192) != 57344 & $6 >>> 0 >= 55296)) {
                  HEAP8[$8 + 6 | 0] = $6 & 63 | 128;
                  HEAP8[$8 + 4 | 0] = $6 >>> 12 | 224;
                  HEAP8[$8 + 5 | 0] = $6 >>> 6 & 63 | 128;
                  $6 = 3;
                  break label$101;
                 }
                 if ($6 - 65536 >>> 0 <= 1048575) {
                  HEAP8[$8 + 7 | 0] = $6 & 63 | 128;
                  HEAP8[$8 + 4 | 0] = $6 >>> 18 | 240;
                  HEAP8[$8 + 6 | 0] = $6 >>> 6 & 63 | 128;
                  HEAP8[$8 + 5 | 0] = $6 >>> 12 & 63 | 128;
                  $6 = 4;
                  break label$101;
                 }
                 HEAP32[250078] = 25;
                 break label$2;
                }
                HEAP8[$8 + 4 | 0] = $6;
                $6 = 1;
               }
               if ($6 >>> 0 > $11_1 - $5_1 >>> 0) {
                break label$99
               }
               $9_1 = $9_1 + 4 | 0;
               $5_1 = $5_1 + $6 | 0;
               if ($11_1 >>> 0 > $5_1 >>> 0) {
                continue
               }
              }
              break;
             };
             if (($5_1 | 0) < 0) {
              break label$4
             }
             $48($0_1, 32, $14_1, $5_1, $19_1);
             if (!$5_1) {
              $5_1 = 0;
              break label$60;
             }
             $6 = 0;
             while (1) {
              $9_1 = HEAP32[$7 >> 2];
              if (!$9_1) {
               break label$60
              }
              $10_1 = $8 + 4 | 0;
              __inlined_func$49 : {
               label$112 : {
                if ($9_1 >>> 0 <= 127) {
                 break label$112
                }
                $15_1 = HEAP32[249953];
                if (!$15_1) {
                 HEAP32[249953] = 999788;
                 $15_1 = 999788;
                }
                if (!HEAP32[$15_1 >> 2]) {
                 if (($9_1 & -128) == 57216) {
                  break label$112
                 }
                 HEAP32[250078] = 25;
                 $9_1 = -1;
                 break __inlined_func$49;
                }
                if ($9_1 >>> 0 <= 2047) {
                 HEAP8[$10_1 + 1 | 0] = $9_1 & 63 | 128;
                 HEAP8[$10_1 | 0] = $9_1 >>> 6 | 192;
                 $9_1 = 2;
                 break __inlined_func$49;
                }
                if (!(($9_1 & -8192) != 57344 & $9_1 >>> 0 >= 55296)) {
                 HEAP8[$10_1 + 2 | 0] = $9_1 & 63 | 128;
                 HEAP8[$10_1 | 0] = $9_1 >>> 12 | 224;
                 HEAP8[$10_1 + 1 | 0] = $9_1 >>> 6 & 63 | 128;
                 $9_1 = 3;
                 break __inlined_func$49;
                }
                if ($9_1 - 65536 >>> 0 <= 1048575) {
                 HEAP8[$10_1 + 3 | 0] = $9_1 & 63 | 128;
                 HEAP8[$10_1 | 0] = $9_1 >>> 18 | 240;
                 HEAP8[$10_1 + 2 | 0] = $9_1 >>> 6 & 63 | 128;
                 HEAP8[$10_1 + 1 | 0] = $9_1 >>> 12 & 63 | 128;
                 $9_1 = 4;
                 break __inlined_func$49;
                }
                HEAP32[250078] = 25;
                $9_1 = -1;
                break __inlined_func$49;
               }
               HEAP8[$10_1 | 0] = $9_1;
               $9_1 = 1;
              }
              $6 = $6 + $9_1 | 0;
              if ($5_1 >>> 0 < $6 >>> 0) {
               break label$60
              }
              if (!(HEAPU8[$0_1 | 0] & 32)) {
               $41($8 + 4 | 0, $9_1, $0_1)
              }
              $7 = $7 + 4 | 0;
              if ($5_1 >>> 0 > $6 >>> 0) {
               continue
              }
              break;
             };
            }
            $48($0_1, 32, $14_1, $5_1, $19_1 ^ 8192);
            $5_1 = ($5_1 | 0) < ($14_1 | 0) ? $14_1 : $5_1;
            continue;
           }
           HEAP32[250078] = 28;
           break label$2;
          }
          $12_1 = 0;
          $21_1 = 65536;
          $5_1 = $29;
          $13_1 = $19_1;
          break label$6;
         }
         $5_1 = ($11_1 | 0) < 0;
         if ($5_1 & $20) {
          break label$4
         }
         $17_1 = HEAPF64[$8 + 40 >> 3];
         HEAP32[$8 + 604 >> 2] = 0;
         wasm2js_scratch_store_f64(+$17_1);
         $18 = wasm2js_scratch_load_i32(1) | 0;
         label$11213 : {
          if (!(wasm2js_scratch_load_i32(0) >>> 0 > 4294967295 & ($18 | 0) >= -1 | ($18 | 0) >= 0)) {
           $17_1 = -$17_1;
           $28 = 1;
           $33_1 = 65546;
           $6 = 0;
           break label$11213;
          }
          if ($19_1 & 2048) {
           $28 = 1;
           $33_1 = 65549;
           $6 = 0;
           break label$11213;
          }
          $28 = $19_1 & 1;
          $33_1 = $28 ? 65552 : 65547;
          $6 = !$28;
         }
         $42_1 = $6;
         if (!($17_1 < infinity)) {
          $6 = $28 + 3 | 0;
          label$116 : {
           if ($19_1 & 8192) {
            break label$116
           }
           if ($6 >>> 0 >= $14_1 >>> 0) {
            break label$116
           }
           $5_1 = $14_1 - $6 | 0;
           $9_1 = $5_1 >>> 0 < 256;
           $7 = $9_1 ? $5_1 : 256;
           if ($7) {
            wasm2js_memory_fill($8 + 608 | 0, 32, $7)
           }
           if (!$9_1) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($8 + 608 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            };
            $16_1 = HEAP32[$0_1 >> 2];
           }
           if ($16_1 & 32) {
            break label$116
           }
           $41($8 + 608 | 0, $5_1, $0_1);
           $16_1 = HEAP32[$0_1 >> 2];
          }
          if (!($16_1 & 32)) {
           $41($33_1, $28, $0_1);
           $16_1 = HEAP32[$0_1 >> 2];
          }
          if (!($16_1 & 32)) {
           $5_1 = $25_1 & 32;
           $41($17_1 != $17_1 ? ($5_1 ? 65572 : 65681) : $5_1 ? 65576 : 65685, 3, $0_1);
          }
          label$123 : {
           if (($19_1 & 73728) != 8192) {
            break label$123
           }
           if ($6 >>> 0 >= $14_1 >>> 0) {
            break label$123
           }
           $5_1 = $14_1 - $6 | 0;
           $9_1 = $5_1 >>> 0 < 256;
           $7 = $9_1 ? $5_1 : 256;
           if ($7) {
            wasm2js_memory_fill($8 + 608 | 0, 32, $7)
           }
           if (!$9_1) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($8 + 608 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            }
           }
           if (HEAPU8[$0_1 | 0] & 32) {
            break label$123
           }
           $41($8 + 608 | 0, $5_1, $0_1);
          }
          $5_1 = $6 >>> 0 < $14_1 >>> 0 ? $14_1 : $6;
          continue;
         }
         label$128 : {
          label$129 : {
           label$130 : {
            $17_1 = $50($17_1, $8 + 604 | 0);
            $17_1 = $17_1 + $17_1;
            if ($17_1 != 0.0) {
             $6 = HEAP32[$8 + 604 >> 2];
             HEAP32[$8 + 604 >> 2] = $6 - 1;
             $26_1 = $25_1 | 32;
             if (($26_1 | 0) != 97) {
              break label$130
             }
             break label$128;
            }
            $26_1 = $25_1 | 32;
            if (($26_1 | 0) == 97) {
             break label$128
            }
            $7 = HEAP32[$8 + 604 >> 2];
            $13_1 = $5_1 ? 6 : $11_1;
            break label$129;
           }
           $7 = $6 - 29 | 0;
           HEAP32[$8 + 604 >> 2] = $7;
           $17_1 = $17_1 * 268435456.0;
           $13_1 = $5_1 ? 6 : $11_1;
          }
          $34_1 = ($7 | 0) < 0;
          $16_1 = ($8 + 48 | 0) + ($34_1 ? 0 : 488) | 0;
          $6 = $16_1;
          while (1) {
           $5_1 = ~~$17_1 >>> 0;
           HEAP32[$6 >> 2] = $5_1;
           $6 = $6 + 4 | 0;
           $17_1 = ($17_1 - +($5_1 >>> 0)) * 1.0e9;
           if ($17_1 != 0.0) {
            continue
           }
           break;
          };
          label$133 : {
           if (($7 | 0) <= 0) {
            $5_1 = $6;
            $9_1 = $16_1;
            break label$133;
           }
           $9_1 = $16_1;
           while (1) {
            $7 = $7 >>> 0 < 29 ? $7 : 29;
            $5_1 = $6 - 4 | 0;
            label$136 : {
             if ($9_1 >>> 0 > $5_1 >>> 0) {
              break label$136
             }
             $22_1 = 0;
             $10_1 = 0;
             while (1) {
              $15_1 = HEAP32[$5_1 >> 2];
              $18 = $7 & 31;
              if (($7 & 63) >>> 0 >= 32) {
               $11_1 = $15_1 << $18;
               $18 = 0;
              } else {
               $11_1 = (1 << $18) - 1 & $15_1 >>> 32 - $18;
               $18 = $15_1 << $18;
              }
              $15_1 = $10_1 + $11_1 | 0;
              $18 = $18 + $22_1 | 0;
              $30_1 = $18;
              $11_1 = $18;
              $15_1 = $11_1 >>> 0 < $22_1 >>> 0 ? $15_1 + 1 | 0 : $15_1;
              $18 = $15_1;
              $22_1 = __wasm_i64_udiv($11_1, $15_1, 1e9);
              $10_1 = i64toi32_i32$HIGH_BITS;
              HEAP32[$5_1 >> 2] = __wasm_i64_mul($22_1, $10_1, -1e9) + $11_1;
              $5_1 = $5_1 - 4 | 0;
              if ($9_1 >>> 0 <= $5_1 >>> 0) {
               continue
              }
              break;
             };
             if (!$18 & $30_1 >>> 0 < 1e9) {
              break label$136
             }
             $9_1 = $9_1 - 4 | 0;
             HEAP32[$9_1 >> 2] = $22_1;
            }
            while (1) {
             $5_1 = $6;
             if ($5_1 >>> 0 > $9_1 >>> 0) {
              $6 = $5_1 - 4 | 0;
              if (!HEAP32[$6 >> 2]) {
               continue
              }
             }
             break;
            };
            $7 = HEAP32[$8 + 604 >> 2] - $7 | 0;
            HEAP32[$8 + 604 >> 2] = $7;
            $6 = $5_1;
            if (($7 | 0) > 0) {
             continue
            }
            break;
           };
          }
          if (($7 | 0) < 0) {
           $21_1 = (($13_1 + 25 >>> 0) / 9 | 0) + 1 | 0;
           $27_1 = ($26_1 | 0) == 102;
           while (1) {
            $6 = 0 - $7 | 0;
            $12_1 = $6 >>> 0 < 9 ? $6 : 9;
            label$142 : {
             if ($5_1 >>> 0 <= $9_1 >>> 0) {
              $6 = HEAP32[$9_1 >> 2] ? 0 : 4;
              break label$142;
             }
             $11_1 = 1e9 >>> $12_1 | 0;
             $20 = -1 << $12_1 ^ -1;
             $7 = 0;
             $6 = $9_1;
             while (1) {
              $10_1 = HEAP32[$6 >> 2];
              HEAP32[$6 >> 2] = $7 + ($10_1 >>> $12_1 | 0);
              $7 = Math_imul($11_1, $10_1 & $20);
              $6 = $6 + 4 | 0;
              if ($5_1 >>> 0 > $6 >>> 0) {
               continue
              }
              break;
             };
             $6 = HEAP32[$9_1 >> 2] ? 0 : 4;
             if (!$7) {
              break label$142
             }
             HEAP32[$5_1 >> 2] = $7;
             $5_1 = $5_1 + 4 | 0;
            }
            $7 = $12_1 + HEAP32[$8 + 604 >> 2] | 0;
            HEAP32[$8 + 604 >> 2] = $7;
            $9_1 = $6 + $9_1 | 0;
            $6 = $27_1 ? $16_1 : $9_1;
            $5_1 = ($21_1 | 0) < $5_1 - $6 >> 2 ? $6 + ($21_1 << 2) | 0 : $5_1;
            if (($7 | 0) < 0) {
             continue
            }
            break;
           };
          }
          $6 = 0;
          label$145 : {
           if ($5_1 >>> 0 <= $9_1 >>> 0) {
            break label$145
           }
           $6 = Math_imul($16_1 - $9_1 >> 2, 9);
           $10_1 = HEAP32[$9_1 >> 2];
           if ($10_1 >>> 0 < 10) {
            break label$145
           }
           $7 = 10;
           while (1) {
            $6 = $6 + 1 | 0;
            $7 = Math_imul($7, 10);
            if ($7 >>> 0 <= $10_1 >>> 0) {
             continue
            }
            break;
           };
          }
          $20 = ($26_1 | 0) == 103;
          $7 = ($13_1 - (($26_1 | 0) == 102 ? 0 : $6) | 0) - ($20 & ($13_1 | 0) != 0) | 0;
          if (($7 | 0) < (Math_imul($5_1 - $16_1 >> 2, 9) - 9 | 0)) {
           $26_1 = $34_1 ? -4092 : -3604;
           $10_1 = $7 + 9216 | 0;
           $12_1 = ($10_1 | 0) / 9 | 0;
           $34_1 = $12_1 << 2;
           $11_1 = ($26_1 + ($8 + 48 | 0) | 0) + $34_1 | 0;
           $7 = 10;
           $12_1 = $10_1 + Math_imul($12_1, -9) | 0;
           label$148 : {
            if (($12_1 | 0) > 7) {
             break label$148
            }
            $21_1 = 0 - $12_1 | 0;
            $10_1 = $21_1 & 7;
            if (($12_1 | 0) <= 0) {
             $27_1 = ($21_1 >>> 3 | 0) + 1 | 0;
             $12_1 = $27_1 & 7;
             label$150 : {
              if ($21_1 >>> 0 >= 56) {
               $7 = $27_1 & 1073741816;
               while (1) {
                $7 = $7 - 8 | 0;
                if ($7) {
                 continue
                }
                break;
               };
               $7 = 0;
               if (!$12_1) {
                break label$150
               }
              }
              $12_1 = 0 - $12_1 | 0;
              while (1) {
               $7 = Math_imul($7, 1e8);
               $12_1 = $12_1 + 1 | 0;
               if ($12_1) {
                continue
               }
               break;
              };
             }
             if (!$10_1) {
              break label$148
             }
            }
            while (1) {
             $7 = Math_imul($7, 10);
             $10_1 = $10_1 - 1 | 0;
             if ($10_1) {
              continue
             }
             break;
            };
           }
           $10_1 = HEAP32[$11_1 >> 2];
           $27_1 = ($10_1 >>> 0) / ($7 >>> 0) | 0;
           $12_1 = Math_imul($7, $27_1);
           $21_1 = $11_1 + 4 | 0;
           label$155 : {
            if (($10_1 | 0) == ($12_1 | 0) & ($21_1 | 0) == ($5_1 | 0)) {
             break label$155
            }
            $10_1 = $10_1 - $12_1 | 0;
            label$157 : {
             if (!($27_1 & 1)) {
              $17_1 = 9007199254740992.0;
              if (($7 | 0) != 1e9) {
               break label$157
              }
              if ($9_1 >>> 0 >= $11_1 >>> 0) {
               break label$157
              }
              if (!(HEAP8[$11_1 - 4 | 0] & 1)) {
               break label$157
              }
             }
             $17_1 = 9007199254740994.0;
            }
            $24_1 = ($5_1 | 0) == ($21_1 | 0) ? 1.0 : 1.5;
            $21_1 = $7 >>> 1 | 0;
            $24_1 = $10_1 >>> 0 < $21_1 >>> 0 ? .5 : ($21_1 | 0) == ($10_1 | 0) ? $24_1 : 1.5;
            label$159 : {
             if ($42_1) {
              break label$159
             }
             if (HEAPU8[$33_1 | 0] != 45) {
              break label$159
             }
             $24_1 = -$24_1;
             $17_1 = -$17_1;
            }
            HEAP32[$11_1 >> 2] = $12_1;
            if ($17_1 == $17_1 + $24_1) {
             break label$155
            }
            $6 = $7 + $12_1 | 0;
            HEAP32[$11_1 >> 2] = $6;
            if ($6 >>> 0 >= 1e9) {
             $6 = ($26_1 + $34_1 | 0) + $37 | 0;
             while (1) {
              HEAP32[$6 + 4 >> 2] = 0;
              if ($6 >>> 0 < $9_1 >>> 0) {
               $9_1 = $9_1 - 4 | 0;
               HEAP32[$9_1 >> 2] = 0;
              }
              $7 = HEAP32[$6 >> 2] + 1 | 0;
              HEAP32[$6 >> 2] = $7;
              $6 = $6 - 4 | 0;
              if ($7 >>> 0 > 999999999) {
               continue
              }
              break;
             };
             $11_1 = $6 + 4 | 0;
            }
            $6 = Math_imul($16_1 - $9_1 >> 2, 9);
            $10_1 = HEAP32[$9_1 >> 2];
            if ($10_1 >>> 0 < 10) {
             break label$155
            }
            $7 = 10;
            while (1) {
             $6 = $6 + 1 | 0;
             $7 = Math_imul($7, 10);
             if ($7 >>> 0 <= $10_1 >>> 0) {
              continue
             }
             break;
            };
           }
           $7 = $11_1 + 4 | 0;
           $5_1 = $5_1 >>> 0 > $7 >>> 0 ? $7 : $5_1;
          }
          while (1) {
           $10_1 = $5_1;
           $7 = $9_1 >>> 0 >= $5_1 >>> 0;
           if (!$7) {
            $5_1 = $10_1 - 4 | 0;
            if (!HEAP32[$5_1 >> 2]) {
             continue
            }
           }
           break;
          };
          label$166 : {
           if (!$20) {
            $20 = $19_1 & 8;
            break label$166;
           }
           $5_1 = $13_1 ? $13_1 : 1;
           $12_1 = ($6 | 0) < ($5_1 | 0) & ($6 | 0) > -5;
           $13_1 = ($12_1 ? $6 ^ -1 : -1) + $5_1 | 0;
           $25_1 = $25_1 + ($12_1 ? -1 : -2) | 0;
           $20 = $19_1 & 8;
           if ($20) {
            break label$166
           }
           $5_1 = -9;
           label$168 : {
            if ($7) {
             break label$168
            }
            $12_1 = HEAP32[$10_1 - 4 >> 2];
            if (!$12_1) {
             break label$168
            }
            $5_1 = 0;
            if (($12_1 >>> 0) % 10 | 0) {
             break label$168
            }
            $7 = 10;
            $5_1 = -1;
            while (1) {
             $5_1 = $5_1 + 1 | 0;
             $7 = Math_imul($7, 10);
             if (!(($12_1 >>> 0) % ($7 >>> 0) | 0)) {
              continue
             }
             break;
            };
            $5_1 = $5_1 ^ -1;
           }
           $7 = Math_imul($10_1 - $16_1 >> 2, 9);
           if (($25_1 & -33) == 70) {
            $20 = 0;
            $5_1 = ($5_1 + $7 | 0) - 9 | 0;
            $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
            $13_1 = ($5_1 | 0) > ($13_1 | 0) ? $13_1 : $5_1;
            break label$166;
           }
           $20 = 0;
           $5_1 = ($5_1 + ($6 + $7 | 0) | 0) - 9 | 0;
           $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
           $13_1 = ($5_1 | 0) > ($13_1 | 0) ? $13_1 : $5_1;
          }
          $21_1 = $13_1 | $20;
          if ((($21_1 ? 2147483645 : 2147483646) | 0) < ($13_1 | 0)) {
           break label$4
          }
          $11_1 = ((($21_1 | 0) != 0) + $13_1 | 0) + 1 | 0;
          $26_1 = ($25_1 & -33) != 70;
          label$171 : {
           if (!$26_1) {
            if (($11_1 ^ 2147483647) < ($6 | 0)) {
             break label$4
            }
            $5_1 = ($6 | 0) > 0 ? $6 : 0;
            break label$171;
           }
           $5_1 = $6 >> 31;
           $12_1 = ($5_1 ^ $6) - $5_1 | 0;
           label$173 : {
            if ($12_1 >>> 0 < 10) {
             $7 = $31_1;
             break label$173;
            }
            $7 = $31_1;
            while (1) {
             $5_1 = $12_1;
             $12_1 = ($5_1 >>> 0) / 10 | 0;
             $7 = $7 - 1 | 0;
             HEAP8[$7 | 0] = Math_imul($12_1, 246) + $5_1 | 48;
             if ($5_1 >>> 0 > 99) {
              continue
             }
             break;
            };
           }
           if ($12_1) {
            $7 = $7 - 1 | 0;
            HEAP8[$7 | 0] = $12_1 | 48;
           }
           if (($31_1 - $7 | 0) <= 1) {
            $5_1 = $7 + $38_1 | 0;
            if ($5_1) {
             wasm2js_memory_fill($36_1, 48, $5_1)
            }
            $7 = $36_1;
           }
           $27_1 = $7 - 2 | 0;
           HEAP8[$27_1 | 0] = $25_1;
           HEAP8[$7 - 1 | 0] = ($6 | 0) < 0 ? 45 : 43;
           $5_1 = $31_1 - $27_1 | 0;
           if (($5_1 | 0) > ($11_1 ^ 2147483647)) {
            break label$4
           }
          }
          $5_1 = $5_1 + $11_1 | 0;
          if (($5_1 | 0) > ($28 ^ 2147483647)) {
           break label$4
          }
          $11_1 = $5_1 + $28 | 0;
          $19_1 = $19_1 & 73728;
          label$179 : {
           if ($19_1) {
            break label$179
           }
           if (($11_1 | 0) >= ($14_1 | 0)) {
            break label$179
           }
           $5_1 = $14_1 - $11_1 | 0;
           $6 = $5_1 >>> 0 < 256;
           $7 = $6 ? $5_1 : 256;
           if ($7) {
            wasm2js_memory_fill($8 + 608 | 0, 32, $7)
           }
           if (!$6) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($8 + 608 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            }
           }
           if (HEAPU8[$0_1 | 0] & 32) {
            break label$179
           }
           $41($8 + 608 | 0, $5_1, $0_1);
          }
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $41($33_1, $28, $0_1)
          }
          label$185 : {
           if (($19_1 | 0) != 65536) {
            break label$185
           }
           if (($11_1 | 0) >= ($14_1 | 0)) {
            break label$185
           }
           $5_1 = $14_1 - $11_1 | 0;
           $6 = $5_1 >>> 0 < 256;
           $7 = $6 ? $5_1 : 256;
           if ($7) {
            wasm2js_memory_fill($8 + 608 | 0, 48, $7)
           }
           if (!$6) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($8 + 608 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            }
           }
           if (HEAPU8[$0_1 | 0] & 32) {
            break label$185
           }
           $41($8 + 608 | 0, $5_1, $0_1);
          }
          label$190 : {
           if (!$26_1) {
            $12_1 = $9_1 >>> 0 > $16_1 >>> 0 ? $16_1 : $9_1;
            $7 = $12_1;
            while (1) {
             $6 = 9;
             $9_1 = HEAP32[$7 >> 2];
             if ($9_1 >>> 0 >= 10) {
              while (1) {
               $5_1 = $9_1;
               $9_1 = ($5_1 >>> 0) / 10 | 0;
               $6 = $6 - 1 | 0;
               HEAP8[$6 + ($8 + 576 | 0) | 0] = Math_imul($9_1, 246) + $5_1 | 48;
               if ($5_1 >>> 0 > 99) {
                continue
               }
               break;
              }
             }
             if ($9_1) {
              $6 = $6 - 1 | 0;
              HEAP8[$6 + ($8 + 576 | 0) | 0] = $9_1 | 48;
             }
             $5_1 = $6 + ($8 + 576 | 0) | 0;
             label$196 : {
              if (($7 | 0) != ($12_1 | 0)) {
               if (($6 | 0) <= 0) {
                break label$196
               }
               $5_1 = $6 + $41_1 | 0;
               $5_1 = $5_1 >>> 0 > $8 + 576 >>> 0 ? $8 + 576 | 0 : $5_1;
               $6 = (($8 + 576 | 0) + $6 | 0) - $5_1 | 0;
               if (!$6) {
                break label$196
               }
               wasm2js_memory_fill($5_1, 48, $6);
               break label$196;
              }
              if (($6 | 0) != 9) {
               break label$196
              }
              $5_1 = $5_1 - 1 | 0;
              HEAP8[$5_1 | 0] = 48;
             }
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($5_1, $35 - $5_1 | 0, $0_1)
             }
             $7 = $7 + 4 | 0;
             if ($16_1 >>> 0 >= $7 >>> 0) {
              continue
             }
             break;
            };
            label$199 : {
             if (!$21_1) {
              break label$199
             }
             if (HEAPU8[$0_1 | 0] & 32) {
              break label$199
             }
             $41(65689, 1, $0_1);
            }
            label$200 : {
             if (($13_1 | 0) <= 0) {
              $5_1 = $13_1;
              break label$200;
             }
             if ($7 >>> 0 >= $10_1 >>> 0) {
              $5_1 = $13_1;
              break label$200;
             }
             while (1) {
              $9_1 = HEAP32[$7 >> 2];
              label$204 : {
               if ($9_1 >>> 0 < 10) {
                $6 = $35;
                break label$204;
               }
               $6 = $35;
               while (1) {
                $5_1 = $9_1;
                $9_1 = ($5_1 >>> 0) / 10 | 0;
                $6 = $6 - 1 | 0;
                HEAP8[$6 | 0] = Math_imul($9_1, 246) + $5_1 | 48;
                if ($5_1 >>> 0 > 99) {
                 continue
                }
                break;
               };
              }
              if ($9_1) {
               $6 = $6 - 1 | 0;
               HEAP8[$6 | 0] = $9_1 | 48;
              }
              if ($6 >>> 0 > $8 + 576 >>> 0) {
               $5_1 = $6 - ($8 + 576 | 0) | 0;
               if ($5_1) {
                wasm2js_memory_fill($8 + 576 | 0, 48, $5_1)
               }
               $6 = $8 + 576 | 0;
              }
              if (!(HEAPU8[$0_1 | 0] & 32)) {
               $41($6, $13_1 >>> 0 < 9 ? $13_1 : 9, $0_1)
              }
              $5_1 = $13_1 - 9 | 0;
              $7 = $7 + 4 | 0;
              if ($10_1 >>> 0 <= $7 >>> 0) {
               break label$200
              }
              $6 = ($13_1 | 0) > 9;
              $13_1 = $5_1;
              if ($6) {
               continue
              }
              break;
             };
            }
            $48($0_1, 48, $5_1 + 9 | 0, 9, 0);
            break label$190;
           }
           label$211 : {
            if (($13_1 | 0) < 0) {
             break label$211
            }
            $12_1 = $9_1 >>> 0 < $10_1 >>> 0 ? $10_1 : $9_1 + 4 | 0;
            $10_1 = $9_1;
            while (1) {
             $6 = 9;
             $7 = HEAP32[$10_1 >> 2];
             if ($7 >>> 0 >= 10) {
              while (1) {
               $5_1 = $7;
               $7 = ($5_1 >>> 0) / 10 | 0;
               $6 = $6 - 1 | 0;
               HEAP8[$6 + ($8 + 576 | 0) | 0] = Math_imul($7, 246) + $5_1 | 48;
               if ($5_1 >>> 0 > 99) {
                continue
               }
               break;
              }
             }
             if ($7) {
              $6 = $6 - 1 | 0;
              HEAP8[$6 + ($8 + 576 | 0) | 0] = $7 | 48;
             }
             $5_1 = $6 + ($8 + 576 | 0) | 0;
             if (($6 | 0) == 9) {
              $5_1 = $5_1 - 1 | 0;
              HEAP8[$5_1 | 0] = 48;
             }
             label$217 : {
              if (($9_1 | 0) != ($10_1 | 0)) {
               if ($8 + 576 >>> 0 >= $5_1 >>> 0) {
                break label$217
               }
               $5_1 = $5_1 - ($8 + 576 | 0) | 0;
               if ($5_1) {
                wasm2js_memory_fill($8 + 576 | 0, 48, $5_1)
               }
               $5_1 = $8 + 576 | 0;
               break label$217;
              }
              if (!(HEAPU8[$0_1 | 0] & 32)) {
               $41($5_1, 1, $0_1)
              }
              $5_1 = $5_1 + 1 | 0;
              if (!($13_1 | $20)) {
               break label$217
              }
              if (HEAPU8[$0_1 | 0] & 32) {
               break label$217
              }
              $41(65689, 1, $0_1);
             }
             $6 = $35 - $5_1 | 0;
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($5_1, ($6 | 0) < ($13_1 | 0) ? $6 : $13_1, $0_1)
             }
             $13_1 = $13_1 - $6 | 0;
             $10_1 = $10_1 + 4 | 0;
             if ($12_1 >>> 0 <= $10_1 >>> 0) {
              break label$211
             }
             if (($13_1 | 0) >= 0) {
              continue
             }
             break;
            };
           }
           $48($0_1, 48, $13_1 + 18 | 0, 18, 0);
           if (HEAPU8[$0_1 | 0] & 32) {
            break label$190
           }
           $41($27_1, $31_1 - $27_1 | 0, $0_1);
          }
          label$222 : {
           if (($19_1 | 0) != 8192) {
            break label$222
           }
           if (($11_1 | 0) >= ($14_1 | 0)) {
            break label$222
           }
           $5_1 = $14_1 - $11_1 | 0;
           $6 = $5_1 >>> 0 < 256;
           $9_1 = $6 ? $5_1 : 256;
           if ($9_1) {
            wasm2js_memory_fill($8 + 608 | 0, 32, $9_1)
           }
           if (!$6) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $41($8 + 608 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            }
           }
           if (HEAPU8[$0_1 | 0] & 32) {
            break label$222
           }
           $41($8 + 608 | 0, $5_1, $0_1);
          }
          $5_1 = ($11_1 | 0) < ($14_1 | 0) ? $14_1 : $11_1;
          continue;
         }
         $13_1 = ($25_1 << 26 >> 31 & 9) + $33_1 | 0;
         label$227 : {
          if ($11_1 >>> 0 > 12) {
           break label$227
          }
          $24_1 = 1.0;
          $5_1 = 52 - ($11_1 << 2) | 0;
          label$114 : {
           if (($5_1 | 0) >= 1024) {
            $24_1 = 8988465674311579538646525.0e283;
            if ($5_1 >>> 0 < 2047) {
             $5_1 = $5_1 - 1023 | 0;
             break label$114;
            }
            $24_1 = infinity;
            $5_1 = ($5_1 >>> 0 < 3069 ? $5_1 : 3069) - 2046 | 0;
            break label$114;
           }
           if (($5_1 | 0) > -1023) {
            break label$114
           }
           $24_1 = 2.004168360008973e-292;
           if ($5_1 >>> 0 > 4294965304) {
            $5_1 = $5_1 + 969 | 0;
            break label$114;
           }
           $24_1 = 0.0;
           $5_1 = ($5_1 >>> 0 > 4294964336 ? $5_1 : -2960) + 1938 | 0;
          }
          $5_1 = $5_1 + 1023 << 20;
          wasm2js_scratch_store_i32(0, 0);
          wasm2js_scratch_store_i32(1, $5_1 | 0);
          $24_1 = $24_1 * +wasm2js_scratch_load_f64();
          if (HEAPU8[$13_1 | 0] == 45) {
           $17_1 = -($24_1 + (-$17_1 - $24_1));
           break label$227;
          }
          $17_1 = $17_1 + $24_1 - $24_1;
         }
         $6 = 12;
         $7 = HEAP32[$8 + 604 >> 2];
         $5_1 = $7 >> 31;
         $9_1 = ($5_1 ^ $7) - $5_1 | 0;
         if ($9_1 >>> 0 >= 10) {
          while (1) {
           $5_1 = $9_1;
           $9_1 = ($5_1 >>> 0) / 10 | 0;
           $6 = $6 - 1 | 0;
           HEAP8[$6 + ($8 + 564 | 0) | 0] = Math_imul($9_1, 246) + $5_1 | 48;
           if ($5_1 >>> 0 > 99) {
            continue
           }
           break;
          }
         }
         if ($9_1) {
          $6 = $6 - 1 | 0;
          HEAP8[$6 + ($8 + 564 | 0) | 0] = $9_1 | 48;
         }
         $5_1 = $6 + ($8 + 564 | 0) | 0;
         if (($6 | 0) == 12) {
          $5_1 = $5_1 - 1 | 0;
          HEAP8[$5_1 | 0] = 48;
         }
         $12_1 = $28 | 2;
         $9_1 = $25_1 & 32;
         $10_1 = $5_1 - 2 | 0;
         HEAP8[$10_1 | 0] = $25_1 + 15;
         HEAP8[$5_1 - 1 | 0] = ($7 | 0) < 0 ? 45 : 43;
         $7 = !($19_1 & 8) & ($11_1 | 0) <= 0;
         $6 = $8 + 576 | 0;
         while (1) {
          $5_1 = $6;
          $6 = ~~$17_1;
          HEAP8[$5_1 | 0] = $9_1 | HEAPU8[$6 + 66384 | 0];
          $17_1 = ($17_1 - +($6 | 0)) * 16.0;
          $6 = $5_1 + 1 | 0;
          label$234 : {
           if (($6 - ($8 + 576 | 0) | 0) != 1) {
            break label$234
           }
           if ($17_1 == 0.0 & $7) {
            break label$234
           }
           HEAP8[$5_1 + 1 | 0] = 46;
           $6 = $5_1 + 2 | 0;
          }
          if ($17_1 != 0.0) {
           continue
          }
          break;
         };
         $20 = $31_1 - $10_1 | 0;
         if ((2147483643 - ($20 + $28 | 0) | 0) < ($11_1 | 0)) {
          break label$4
         }
         $9_1 = $6 - ($8 + 576 | 0) | 0;
         $11_1 = $11_1 ? (($11_1 | 0) > ($9_1 - 2 | 0) ? $11_1 + 2 | 0 : $9_1) : $9_1;
         $6 = $11_1 + ($12_1 + $20 | 0) | 0;
         $7 = $19_1 & 73728;
         label$235 : {
          if ($7) {
           break label$235
          }
          if (($6 | 0) >= ($14_1 | 0)) {
           break label$235
          }
          $5_1 = $14_1 - $6 | 0;
          $16_1 = $5_1 >>> 0 < 256;
          $19_1 = $16_1 ? $5_1 : 256;
          if ($19_1) {
           wasm2js_memory_fill($8 + 608 | 0, 32, $19_1)
          }
          if (!$16_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $41($8 + 608 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break label$235
          }
          $41($8 + 608 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $41($13_1, $12_1, $0_1)
         }
         label$241 : {
          if (($7 | 0) != 65536) {
           break label$241
          }
          if (($6 | 0) >= ($14_1 | 0)) {
           break label$241
          }
          $5_1 = $14_1 - $6 | 0;
          $12_1 = $5_1 >>> 0 < 256;
          $13_1 = $12_1 ? $5_1 : 256;
          if ($13_1) {
           wasm2js_memory_fill($8 + 608 | 0, 48, $13_1)
          }
          if (!$12_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $41($8 + 608 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break label$241
          }
          $41($8 + 608 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $41($8 + 576 | 0, $9_1, $0_1)
         }
         $5_1 = $11_1 - $9_1 | 0;
         label$247 : {
          if (($5_1 | 0) <= 0) {
           break label$247
          }
          $9_1 = $5_1 >>> 0 < 256;
          $12_1 = $9_1 ? $5_1 : 256;
          if ($12_1) {
           wasm2js_memory_fill($8 + 608 | 0, 48, $12_1)
          }
          if (!$9_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $41($8 + 608 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break label$247
          }
          $41($8 + 608 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $41($10_1, $20, $0_1)
         }
         label$253 : {
          if (($7 | 0) != 8192) {
           break label$253
          }
          if (($6 | 0) >= ($14_1 | 0)) {
           break label$253
          }
          $5_1 = $14_1 - $6 | 0;
          $9_1 = $5_1 >>> 0 < 256;
          $7 = $9_1 ? $5_1 : 256;
          if ($7) {
           wasm2js_memory_fill($8 + 608 | 0, 32, $7)
          }
          if (!$9_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $41($8 + 608 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break label$253
          }
          $41($8 + 608 | 0, $5_1, $0_1);
         }
         $5_1 = ($6 | 0) < ($14_1 | 0) ? $14_1 : $6;
         continue;
        }
        HEAP8[$8 + 39 | 0] = $5_1;
        $12_1 = 0;
        $21_1 = 65536;
        $11_1 = 1;
        $6 = $40_1;
        $5_1 = $29;
       }
       $10_1 = $5_1 - $6 | 0;
       $16_1 = ($10_1 | 0) < ($11_1 | 0) ? $11_1 : $10_1;
       if (($16_1 | 0) > ($12_1 ^ 2147483647)) {
        break label$4
       }
       $7 = $12_1 + $16_1 | 0;
       $5_1 = ($7 | 0) < ($14_1 | 0) ? $14_1 : $7;
       if ($9_1 >>> 0 < $5_1 >>> 0) {
        break label$4
       }
       $20 = $13_1 & 73728;
       label$258 : {
        if ($20) {
         break label$258
        }
        if (($7 | 0) >= ($14_1 | 0)) {
         break label$258
        }
        $9_1 = $5_1 - $7 | 0;
        $13_1 = $9_1 >>> 0 < 256;
        $19_1 = $13_1 ? $9_1 : 256;
        if ($19_1) {
         wasm2js_memory_fill($8 + 48 | 0, 32, $19_1)
        }
        if (!$13_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $41($8 + 48 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break label$258
        }
        $41($8 + 48 | 0, $9_1, $0_1);
       }
       if (!(HEAPU8[$0_1 | 0] & 32)) {
        $41($21_1, $12_1, $0_1)
       }
       label$264 : {
        if (($20 | 0) != 65536) {
         break label$264
        }
        if (($7 | 0) >= ($14_1 | 0)) {
         break label$264
        }
        $9_1 = $5_1 - $7 | 0;
        $12_1 = $9_1 >>> 0 < 256;
        $13_1 = $12_1 ? $9_1 : 256;
        if ($13_1) {
         wasm2js_memory_fill($8 + 48 | 0, 48, $13_1)
        }
        if (!$12_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $41($8 + 48 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break label$264
        }
        $41($8 + 48 | 0, $9_1, $0_1);
       }
       label$269 : {
        if (($10_1 | 0) >= ($11_1 | 0)) {
         break label$269
        }
        $9_1 = $16_1 - $10_1 | 0;
        $12_1 = $9_1 >>> 0 < 256;
        $11_1 = $12_1 ? $9_1 : 256;
        if ($11_1) {
         wasm2js_memory_fill($8 + 48 | 0, 48, $11_1)
        }
        if (!$12_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $41($8 + 48 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break label$269
        }
        $41($8 + 48 | 0, $9_1, $0_1);
       }
       if (!(HEAPU8[$0_1 | 0] & 32)) {
        $41($6, $10_1, $0_1)
       }
       if (($20 | 0) != 8192) {
        continue
       }
       if (($7 | 0) >= ($14_1 | 0)) {
        continue
       }
       $6 = $5_1 - $7 | 0;
       $9_1 = $6 >>> 0 < 256;
       $7 = $9_1 ? $6 : 256;
       if ($7) {
        wasm2js_memory_fill($8 + 48 | 0, 32, $7)
       }
       if (!$9_1) {
        while (1) {
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $41($8 + 48 | 0, 256, $0_1)
         }
         $6 = $6 - 256 | 0;
         if ($6 >>> 0 > 255) {
          continue
         }
         break;
        }
       }
       if (HEAPU8[$0_1 | 0] & 32) {
        continue
       }
       $41($8 + 48 | 0, $6, $0_1);
       continue;
      }
      break;
     };
     break;
    };
    HEAP32[250078] = 61;
   }
   $23_1 = -1;
  }
  global$0 = $8 + 864 | 0;
  return $23_1;
 }

 function $46($0_1, $1, $2_1) {
  label$1 : {
   switch ($1 - 9 | 0) {
   case 1:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    $1 = HEAP32[$1 >> 2];
    $2_1 = $1 >> 31;
    HEAP32[$0_1 >> 2] = $1;
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    return;
   case 2:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 4:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    $1 = HEAP32[$1 >> 2];
    $2_1 = $1 >> 31;
    HEAP32[$0_1 >> 2] = $1;
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    return;
   case 5:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 3:
    $1 = HEAP32[$2_1 >> 2] + 7 & -8;
    HEAP32[$2_1 >> 2] = $1 + 8;
    $2_1 = HEAP32[$1 + 4 >> 2];
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    return;
   case 6:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    $2_1 = HEAP16[$1 >> 1];
    $1 = $2_1 >> 31;
    HEAP32[$0_1 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1;
    return;
   case 7:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAPU16[$1 >> 1];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 8:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    $2_1 = HEAP8[$1 | 0];
    $1 = $2_1 >> 31;
    HEAP32[$0_1 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1;
    return;
   case 9:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAPU8[$1 | 0];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 10:
    $1 = HEAP32[$2_1 >> 2] + 7 & -8;
    HEAP32[$2_1 >> 2] = $1 + 8;
    $2_1 = HEAP32[$1 >> 2];
    $1 = HEAP32[$1 + 4 >> 2];
    HEAP32[$0_1 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1;
    return;
   case 11:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 12:
    $1 = HEAP32[$2_1 >> 2] + 7 & -8;
    HEAP32[$2_1 >> 2] = $1 + 8;
    $2_1 = HEAP32[$1 >> 2];
    $1 = HEAP32[$1 + 4 >> 2];
    HEAP32[$0_1 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1;
    return;
   case 13:
    $1 = HEAP32[$2_1 >> 2] + 7 & -8;
    HEAP32[$2_1 >> 2] = $1 + 8;
    $2_1 = HEAP32[$1 + 4 >> 2];
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    return;
   case 14:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    $2_1 = HEAP32[$1 >> 2];
    $1 = $2_1 >> 31;
    HEAP32[$0_1 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1;
    return;
   case 15:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   case 16:
    $1 = HEAP32[$2_1 >> 2] + 7 & -8;
    HEAP32[$2_1 >> 2] = $1 + 8;
    HEAPF64[$0_1 >> 3] = HEAPF64[$1 >> 3];
    return;
   case 17:
    $0_1 = 65771;
    while (1) {
     $1 = $0_1 + 5 | 0;
     $0_1 = $0_1 + 4 | 0;
     $1 = HEAP32[$1 >> 2];
     if (((16843008 - $1 | $1) & -2139062144) == -2139062144) {
      continue
     }
     break;
    };
    while (1) {
     $0_1 = $0_1 + 1 | 0;
     if (HEAPU8[$0_1 | 0]) {
      continue
     }
     break;
    };
    $38(65776, 1, $0_1 - 65776 | 0);
    abort();
   case 0:
    $1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 >> 2] = $1 + 4;
    HEAP32[$0_1 >> 2] = HEAP32[$1 >> 2];
    break;
   default:
    break label$1;
   };
  }
 }

 function $48($0_1, $1, $2_1, $3, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 256 | 0;
  global$0 = $5_1;
  label$1 : {
   if (($2_1 | 0) <= ($3 | 0)) {
    break label$1
   }
   if ($4_1 & 73728) {
    break label$1
   }
   $3 = $2_1 - $3 | 0;
   $2_1 = $3 >>> 0 < 256;
   $4_1 = $2_1 ? $3 : 256;
   if ($4_1) {
    wasm2js_memory_fill($5_1, $1, $4_1)
   }
   if (!$2_1) {
    while (1) {
     if (!(HEAPU8[$0_1 | 0] & 32)) {
      $41($5_1, 256, $0_1)
     }
     $3 = $3 - 256 | 0;
     if ($3 >>> 0 > 255) {
      continue
     }
     break;
    }
   }
   if (HEAPU8[$0_1 | 0] & 32) {
    break label$1
   }
   $41($5_1, $3, $0_1);
  }
  global$0 = $5_1 + 256 | 0;
 }

 function $50($0_1, $1) {
  var $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0;
  wasm2js_scratch_store_f64(+$0_1);
  $3 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = 52;
  $2_1 = $5_1 & 31;
  if ($5_1 >>> 0 >= 32) {
   $2_1 = $3 >>> $2_1 | 0
  } else {
   $2_1 = ((1 << $2_1) - 1 & $3) << 32 - $2_1 | $4_1 >>> $2_1
  }
  $2_1 = $2_1 & 2047;
  if (($2_1 | 0) != 2047) {
   if (!$2_1) {
    if ($0_1 == 0.0) {
     HEAP32[$1 >> 2] = 0;
     return $0_1;
    }
    $0_1 = $50($0_1 * 18446744073709551615.0, $1);
    HEAP32[$1 >> 2] = HEAP32[$1 >> 2] + -64;
    return $0_1;
   }
   HEAP32[$1 >> 2] = $2_1 - 1022;
   $3 = $3 & -2146435073 | 1071644672;
   wasm2js_scratch_store_i32(0, $4_1 | 0);
   wasm2js_scratch_store_i32(1, $3 | 0);
   $0_1 = +wasm2js_scratch_load_f64();
  }
  return $0_1;
 }

 function $54($0_1) {
  var $1 = 0;
  if (!$0_1) {
   return __wasm_memory_size() << 16
  }
  label$2 : {
   $1 = $0_1 >>> 16 | 0;
   if ($1 << 16 != ($0_1 | 0)) {
    break label$2
   }
   if (($0_1 | 0) < 0) {
    break label$2
   }
   $0_1 = abort();
   if (($0_1 | 0) == -1) {
    HEAP32[250078] = 48;
    return -1;
   }
   return $0_1 << 16;
  }
  abort();
 }

 function $58($0_1, $1) {
  var $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0.0, $7 = 0, $8 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18 = 0.0, $19_1 = 0, $20 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28 = 0, $29 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35 = 0, $36_1 = 0, $37 = 0, $38_1 = 0, $39 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0;
  $16_1 = global$0 - 48 | 0;
  global$0 = $16_1;
  wasm2js_scratch_store_f64(+$0_1);
  $4_1 = wasm2js_scratch_load_i32(1) | 0;
  $3 = wasm2js_scratch_load_i32(0) | 0;
  $21_1 = $4_1;
  label$1 : {
   label$2 : {
    $2_1 = $4_1;
    $4_1 = $2_1 & 2147483647;
    label$3 : {
     if ($4_1 >>> 0 <= 1074752122) {
      if (($2_1 & 1048575) == 598523) {
       break label$3
      }
      if ($4_1 >>> 0 <= 1073928572) {
       if (($21_1 | 0) >= 0) {
        $0_1 = $0_1 + -1.5707963267341256;
        $6 = $0_1 + -6.077100506506192e-11;
        HEAPF64[$1 >> 3] = $6;
        HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + -6.077100506506192e-11;
        $2_1 = 1;
        break label$1;
       }
       $0_1 = $0_1 + 1.5707963267341256;
       $6 = $0_1 + 6.077100506506192e-11;
       HEAPF64[$1 >> 3] = $6;
       HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + 6.077100506506192e-11;
       $2_1 = -1;
       break label$1;
      }
      if (($21_1 | 0) >= 0) {
       $0_1 = $0_1 + -3.1415926534682512;
       $6 = $0_1 + -1.2154201013012384e-10;
       HEAPF64[$1 >> 3] = $6;
       HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + -1.2154201013012384e-10;
       $2_1 = 2;
       break label$1;
      }
      $0_1 = $0_1 + 3.1415926534682512;
      $6 = $0_1 + 1.2154201013012384e-10;
      HEAPF64[$1 >> 3] = $6;
      HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + 1.2154201013012384e-10;
      $2_1 = -2;
      break label$1;
     }
     if ($4_1 >>> 0 <= 1075594811) {
      if ($4_1 >>> 0 <= 1075183036) {
       if (($4_1 | 0) == 1074977148) {
        break label$3
       }
       if (($21_1 | 0) >= 0) {
        $0_1 = $0_1 + -4.712388980202377;
        $6 = $0_1 + -1.8231301519518578e-10;
        HEAPF64[$1 >> 3] = $6;
        HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + -1.8231301519518578e-10;
        $2_1 = 3;
        break label$1;
       }
       $0_1 = $0_1 + 4.712388980202377;
       $6 = $0_1 + 1.8231301519518578e-10;
       HEAPF64[$1 >> 3] = $6;
       HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + 1.8231301519518578e-10;
       $2_1 = -3;
       break label$1;
      }
      if (($4_1 | 0) == 1075388923) {
       break label$3
      }
      if (($21_1 | 0) >= 0) {
       $0_1 = $0_1 + -6.2831853069365025;
       $6 = $0_1 + -2.430840202602477e-10;
       HEAPF64[$1 >> 3] = $6;
       HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + -2.430840202602477e-10;
       $2_1 = 4;
       break label$1;
      }
      $0_1 = $0_1 + 6.2831853069365025;
      $6 = $0_1 + 2.430840202602477e-10;
      HEAPF64[$1 >> 3] = $6;
      HEAPF64[$1 + 8 >> 3] = $0_1 - $6 + 2.430840202602477e-10;
      $2_1 = -4;
      break label$1;
     }
     if ($4_1 >>> 0 > 1094263290) {
      break label$2
     }
    }
    $6 = $0_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
    $14_1 = $0_1 + $6 * -1.5707963267341256;
    $18 = $6 * 6.077100506506192e-11;
    $0_1 = $14_1 - $18;
    HEAPF64[$1 >> 3] = $0_1;
    $2_1 = $4_1 >>> 20 | 0;
    wasm2js_scratch_store_f64(+$0_1);
    $15_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    label$12 : {
     if (($2_1 - ($15_1 >>> 20 & 2047) | 0) < 17) {
      break label$12
     }
     $18 = $14_1;
     $0_1 = $6 * 6.077100506303966e-11;
     $14_1 = $14_1 - $0_1;
     $18 = $6 * 2.0222662487959506e-21 - ($18 - $14_1 - $0_1);
     $0_1 = $14_1 - $18;
     HEAPF64[$1 >> 3] = $0_1;
     $4_1 = $2_1;
     wasm2js_scratch_store_f64(+$0_1);
     $2_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     if (($4_1 - ($2_1 >>> 20 & 2047) | 0) < 50) {
      break label$12
     }
     $18 = $14_1;
     $0_1 = $6 * 2.0222662487111665e-21;
     $14_1 = $14_1 - $0_1;
     $18 = $6 * 8.4784276603689e-32 - ($18 - $14_1 - $0_1);
     $0_1 = $14_1 - $18;
     HEAPF64[$1 >> 3] = $0_1;
    }
    $2_1 = ~~$6;
    HEAPF64[$1 + 8 >> 3] = $14_1 - $0_1 - $18;
    break label$1;
   }
   if ($4_1 >>> 0 >= 2146435072) {
    $0_1 = $0_1 - $0_1;
    HEAPF64[$1 >> 3] = $0_1;
    HEAPF64[$1 + 8 >> 3] = $0_1;
    $2_1 = 0;
    break label$1;
   }
   $2_1 = $21_1 & 1048575 | 1096810496;
   wasm2js_scratch_store_i32(0, $3 | 0);
   wasm2js_scratch_store_i32(1, $2_1 | 0);
   $0_1 = +wasm2js_scratch_load_f64();
   $6 = +(~~$0_1 | 0);
   HEAPF64[$16_1 + 16 >> 3] = $6;
   $0_1 = ($0_1 - $6) * 16777216.0;
   $6 = +(~~$0_1 | 0);
   HEAPF64[$16_1 + 24 >> 3] = $6;
   HEAPF64[$16_1 + 32 >> 3] = ($0_1 - $6) * 16777216.0;
   $2_1 = $16_1 + 32 | 0;
   $15_1 = 3;
   while (1) {
    $15_1 = $15_1 - 1 | 0;
    $0_1 = HEAPF64[$2_1 >> 3];
    $2_1 = $2_1 - 8 | 0;
    if ($0_1 == 0.0) {
     continue
    }
    break;
   };
   __inlined_func$59 : {
    $24_1 = $16_1 + 16 | 0;
    $3 = 0;
    $7 = global$0 - 560 | 0;
    global$0 = $7;
    $2_1 = ($4_1 >>> 20 | 0) - 1046 | 0;
    $5_1 = ($2_1 - 3 | 0) / 24 | 0;
    $10_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    $12_1 = Math_imul($10_1, -24) + $2_1 | 0;
    $17_1 = HEAP32[17065];
    $11_1 = $15_1 + 1 | 0;
    $23_1 = $11_1 - 1 | 0;
    $2_1 = $17_1 + $23_1 | 0;
    label$10 : {
     if (($2_1 | 0) < 0) {
      break label$10
     }
     if ($2_1) {
      $2_1 = $11_1 + $17_1 | 0;
      $20 = $2_1 & 1;
      $5_1 = (($10_1 << 2) - ($11_1 << 2) | 0) + 68276 | 0;
      $4_1 = $10_1 - $11_1 | 0;
      $8 = $2_1 & -2;
      $13_1 = ($11_1 - $10_1 | 0) - 2 | 0;
      $2_1 = $7 + 320 | 0;
      while (1) {
       $15_1 = $2_1 + 8 | 0;
       label$5 : {
        label$6 : {
         if ((($3 + $4_1 | 0) + 1 | 0) >= 0) {
          HEAPF64[$2_1 >> 3] = HEAP32[$5_1 >> 2];
          break label$6;
         }
         HEAP32[$2_1 >> 2] = 0;
         HEAP32[$2_1 + 4 >> 2] = 0;
         $0_1 = 0.0;
         if (($3 | 0) != ($13_1 | 0)) {
          break label$5
         }
        }
        $0_1 = +HEAP32[$5_1 + 4 >> 2];
       }
       HEAPF64[$15_1 >> 3] = $0_1;
       $2_1 = $2_1 + 16 | 0;
       $5_1 = $5_1 + 8 | 0;
       $3 = $3 + 2 | 0;
       if (($3 | 0) != ($8 | 0)) {
        continue
       }
       break;
      };
      if (!$20) {
       break label$10
      }
      $2_1 = ($3 + $4_1 | 0) + 1 | 0;
     } else {
      $2_1 = $10_1 - $23_1 | 0
     }
     if (($2_1 | 0) < 0) {
      $0_1 = 0.0
     } else {
      $0_1 = +HEAP32[($2_1 << 2) + 68272 >> 2]
     }
     HEAPF64[($7 + 320 | 0) + ($3 << 3) >> 3] = $0_1;
    }
    $9_1 = $12_1 - 24 | 0;
    $2_1 = 0;
    $13_1 = ($17_1 | 0) > 0 ? $17_1 : 0;
    $15_1 = $11_1 & 2147483646;
    $27_1 = $11_1 & 1;
    $8 = ($7 + ($11_1 << 3) | 0) + 304 | 0;
    while (1) {
     $4_1 = $2_1;
     label$11 : {
      if (($11_1 | 0) <= 0) {
       $0_1 = 0.0;
       break label$11;
      }
      label$13 : {
       if (!$23_1) {
        $2_1 = 0;
        $0_1 = 0.0;
        break label$13;
       }
       $0_1 = 0.0;
       $2_1 = $24_1;
       $3 = $8;
       $5_1 = $15_1;
       while (1) {
        $0_1 = HEAPF64[$2_1 + 8 >> 3] * HEAPF64[$3 >> 3] + (HEAPF64[$2_1 >> 3] * HEAPF64[$3 + 8 >> 3] + $0_1);
        $2_1 = $2_1 + 16 | 0;
        $3 = $3 - 16 | 0;
        $5_1 = $5_1 - 2 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
       $2_1 = $15_1;
       if (!$27_1) {
        break label$11
       }
      }
      $0_1 = HEAPF64[($2_1 << 3) + $24_1 >> 3] * HEAPF64[($7 + 320 | 0) + (($4_1 + $23_1 | 0) - $2_1 << 3) >> 3] + $0_1;
     }
     HEAPF64[($4_1 << 3) + $7 >> 3] = $0_1;
     $8 = $8 + 8 | 0;
     $2_1 = $4_1 + 1 | 0;
     if (($4_1 | 0) != ($13_1 | 0)) {
      continue
     }
     break;
    };
    $25_1 = ($12_1 | 0) > 2070;
    $28 = $25_1 ? ($9_1 >>> 0 < 3069 ? $9_1 : 3069) - 2046 | 0 : $12_1 - 1047 | 0;
    $26_1 = ($12_1 | 0) < -1967;
    $29 = $26_1 ? ($9_1 >>> 0 > 4294964336 ? $9_1 : -2960) + 1938 | 0 : $12_1 + 945 | 0;
    $36_1 = 47 - $12_1 | 0;
    $30_1 = 48 - $12_1 | 0;
    $31_1 = $7 + 476 | 0;
    $37 = $31_1 + ($17_1 << 2) | 0;
    $20 = ($10_1 << 2) + 68272 | 0;
    $38_1 = $7 + 312 | 0;
    $39 = $7 + 464 | 0;
    $40_1 = $7 + 480 | 4;
    $41_1 = $7 - 16 | 0;
    $42_1 = ($12_1 | 0) < 1048;
    $32_1 = ($12_1 | 0) < 25;
    $43_1 = $9_1 - 1 | 0;
    $33_1 = ($12_1 | 0) < -998;
    $34_1 = ($12_1 | 0) > 1047;
    $14_1 = $34_1 ? ($25_1 ? infinity : 8988465674311579538646525.0e283) : $33_1 ? ($26_1 ? 0.0 : 2.004168360008973e-292) : 1.0;
    $44_1 = ($12_1 | 0) > -999;
    $4_1 = $17_1;
    while (1) {
     $2_1 = $4_1 << 3;
     $0_1 = HEAPF64[$2_1 + $7 >> 3];
     label$17 : {
      if (($4_1 | 0) <= 0) {
       break label$17
      }
      $13_1 = 1;
      $5_1 = 0;
      if (($4_1 | 0) != 1) {
       $10_1 = $4_1 & 1;
       $13_1 = $4_1 & -2147483647;
       $8 = $4_1 & 2147483646;
       $2_1 = $2_1 + $41_1 | 0;
       $3 = $7 + 480 | 0;
       while (1) {
        $6 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
        HEAP32[$3 >> 2] = ~~($6 * -16777216.0 + $0_1);
        $0_1 = HEAPF64[$2_1 + 8 >> 3] + $6;
        $6 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
        HEAP32[$3 + 4 >> 2] = ~~($6 * -16777216.0 + $0_1);
        $0_1 = HEAPF64[$2_1 >> 3] + $6;
        $3 = $3 + 8 | 0;
        $2_1 = $2_1 - 16 | 0;
        $5_1 = $5_1 + 2 | 0;
        if (($5_1 | 0) != ($8 | 0)) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break label$17
       }
      }
      $6 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
      HEAP32[($7 + 480 | 0) + ($5_1 << 2) >> 2] = ~~($6 * -16777216.0 + $0_1);
      $0_1 = HEAPF64[(($13_1 << 3) + $7 | 0) - 8 >> 3] + $6;
     }
     label$20 : {
      if (!$42_1) {
       $0_1 = $0_1 * 8988465674311579538646525.0e283;
       $0_1 = $25_1 ? $0_1 * 8988465674311579538646525.0e283 : $0_1;
       $2_1 = $28;
       break label$20;
      }
      $2_1 = $9_1;
      if ($44_1) {
       break label$20
      }
      $0_1 = $0_1 * 2.004168360008973e-292;
      $0_1 = $26_1 ? $0_1 * 2.004168360008973e-292 : $0_1;
      $2_1 = $29;
     }
     $2_1 = $2_1 + 1023 << 20;
     wasm2js_scratch_store_i32(0, 0);
     wasm2js_scratch_store_i32(1, $2_1 | 0);
     $0_1 = $0_1 * +wasm2js_scratch_load_f64();
     $0_1 = Math_floor($0_1 * .125) * -8.0 + $0_1;
     $22_1 = ~~$0_1;
     $0_1 = $0_1 - +($22_1 | 0);
     label$23 : {
      label$24 : {
       label$25 : {
        label$26 : {
         if (!$32_1) {
          $2_1 = ($7 + ($4_1 << 2) | 0) + 476 | 0;
          $5_1 = $2_1;
          $2_1 = HEAP32[$2_1 >> 2];
          $3 = $2_1;
          $2_1 = $2_1 >> $30_1;
          $3 = $3 - ($2_1 << $30_1) | 0;
          HEAP32[$5_1 >> 2] = $3;
          $22_1 = $2_1 + $22_1 | 0;
          $19_1 = $3 >> $36_1;
          break label$26;
         }
         if ($9_1) {
          break label$25
         }
         $19_1 = HEAP32[($7 + ($4_1 << 2) | 0) + 476 >> 2] >> 23;
        }
        if (($19_1 | 0) <= 0) {
         break label$23
        }
        break label$24;
       }
       $19_1 = 2;
       if ($0_1 >= .5) {
        break label$24
       }
       $19_1 = 0;
       break label$23;
      }
      $5_1 = 1;
      label$28 : {
       if (($4_1 | 0) <= 0) {
        break label$28
       }
       label$29 : {
        label$30 : {
         if (($4_1 | 0) == 1) {
          $3 = $7 + 480 | 0;
          $2_1 = HEAP32[$7 + 480 >> 2];
          break label$30;
         }
         $45_1 = $4_1 & 1;
         $46_1 = $4_1 & 2147483646;
         $3 = 0;
         $2_1 = $40_1;
         $10_1 = 0;
         while (1) {
          $35 = $2_1 - 4 | 0;
          $5_1 = HEAP32[$35 >> 2];
          $13_1 = 16777215;
          $8 = 16777215;
          label$33 : {
           label$34 : {
            label$35 : {
             if (!$10_1) {
              $8 = 16777216;
              if (!$5_1) {
               break label$35
              }
             }
             HEAP32[$35 >> 2] = $8 - $5_1;
             $5_1 = ($7 + ($3 << 2) | 0) + 484 | 0;
             $8 = HEAP32[$2_1 >> 2];
             break label$34;
            }
            $13_1 = 16777216;
            $5_1 = $2_1;
            $8 = HEAP32[$2_1 >> 2];
            if ($8) {
             break label$34
            }
            $10_1 = 0;
            $5_1 = 1;
            break label$33;
           }
           HEAP32[$5_1 >> 2] = $13_1 - $8;
           $10_1 = 1;
           $5_1 = 0;
          }
          $2_1 = $2_1 + 8 | 0;
          $3 = $3 + 2 | 0;
          if (($3 | 0) != ($46_1 | 0)) {
           continue
          }
          break;
         };
         if (!$45_1) {
          break label$28
         }
         $3 = ($7 + 480 | 0) + ($3 << 2) | 0;
         $2_1 = HEAP32[$3 >> 2];
         if ($5_1) {
          break label$30
         }
         $5_1 = 16777215;
         break label$29;
        }
        $5_1 = 1;
        if (!$2_1) {
         break label$28
        }
        $5_1 = 16777216;
       }
       HEAP32[$3 >> 2] = $5_1 - $2_1;
       $5_1 = 0;
      }
      label$37 : {
       if ($32_1) {
        break label$37
       }
       $2_1 = 8388607;
       label$38 : {
        switch ($43_1 | 0) {
        case 1:
         $2_1 = 4194303;
         break;
        case 0:
         break label$38;
        default:
         break label$37;
        };
       }
       $3 = ($7 + ($4_1 << 2) | 0) + 476 | 0;
       HEAP32[$3 >> 2] = $2_1 & HEAP32[$3 >> 2];
      }
      $22_1 = $22_1 + 1 | 0;
      if (($19_1 | 0) != 2) {
       break label$23
      }
      $0_1 = 1.0 - $0_1;
      $19_1 = 2;
      if ($5_1) {
       break label$23
      }
      $10_1 = ($34_1 ? $28 : $33_1 ? $29 : $9_1) + 1023 << 20;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $10_1 | 0);
      $0_1 = $0_1 - $14_1 * +wasm2js_scratch_load_f64();
     }
     label$40 : {
      label$41 : {
       if ($0_1 == 0.0) {
        if (($4_1 | 0) <= ($17_1 | 0)) {
         break label$40
        }
        $8 = $4_1 - $17_1 | 0;
        $5_1 = $8 & 3;
        $3 = 0;
        $2_1 = $4_1;
        label$43 : {
         if ($17_1 - $2_1 >>> 0 <= 4294967292) {
          $2_1 = ($4_1 << 2) + $39 | 0;
          $13_1 = $8 & -4;
          $8 = $13_1;
          while (1) {
           $3 = HEAP32[$2_1 >> 2] | (HEAP32[$2_1 + 4 >> 2] | (HEAP32[$2_1 + 8 >> 2] | ($3 | HEAP32[$2_1 + 12 >> 2])));
           $2_1 = $2_1 - 16 | 0;
           $8 = $8 - 4 | 0;
           if ($8) {
            continue
           }
           break;
          };
          if (!$5_1) {
           break label$43
          }
          $2_1 = $4_1 - $13_1 | 0;
         }
         $2_1 = ($2_1 << 2) + $31_1 | 0;
         while (1) {
          $3 = $3 | HEAP32[$2_1 >> 2];
          $2_1 = $2_1 - 4 | 0;
          $5_1 = $5_1 - 1 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
        }
        if (!$3) {
         break label$40
        }
        $2_1 = ($7 + ($4_1 << 2) | 0) + 476 | 0;
        while (1) {
         $4_1 = $4_1 - 1 | 0;
         $9_1 = $9_1 - 24 | 0;
         $3 = HEAP32[$2_1 >> 2];
         $2_1 = $2_1 - 4 | 0;
         if (!$3) {
          continue
         }
         break;
        };
        break label$41;
       }
       $2_1 = 24 - $12_1 | 0;
       label$48 : {
        if (($12_1 | 0) <= -1e3) {
         $0_1 = $0_1 * 8988465674311579538646525.0e283;
         if ($2_1 >>> 0 < 2047) {
          $2_1 = -999 - $12_1 | 0;
          break label$48;
         }
         $0_1 = $0_1 * 8988465674311579538646525.0e283;
         $2_1 = ($2_1 >>> 0 < 3069 ? $2_1 : 3069) - 2046 | 0;
         break label$48;
        }
        if (($12_1 | 0) < 1047) {
         break label$48
        }
        $0_1 = $0_1 * 2.004168360008973e-292;
        if ($2_1 >>> 0 > 4294965304) {
         $2_1 = 993 - $12_1 | 0;
         break label$48;
        }
        $0_1 = $0_1 * 2.004168360008973e-292;
        $2_1 = ($2_1 >>> 0 > 4294964336 ? $2_1 : -2960) + 1938 | 0;
       }
       $8 = $2_1 + 1023 << 20;
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, $8 | 0);
       $0_1 = $0_1 * +wasm2js_scratch_load_f64();
       label$52 : {
        if ($0_1 >= 16777216.0) {
         $3 = ~~($0_1 * 5.9604644775390625e-08);
         HEAP32[($7 + 480 | 0) + ($4_1 << 2) >> 2] = ~~(+($3 | 0) * -16777216.0 + $0_1);
         $4_1 = $4_1 + 1 | 0;
         $9_1 = $12_1;
         break label$52;
        }
        $3 = ~~$0_1;
       }
       HEAP32[($7 + 480 | 0) + ($4_1 << 2) >> 2] = $3;
      }
      if (($4_1 | 0) >= 0) {
       label$55 : {
        if (($9_1 | 0) >= 1024) {
         if ($9_1 >>> 0 < 2047) {
          $9_1 = $9_1 - 1023 | 0;
          $0_1 = 8988465674311579538646525.0e283;
          break label$55;
         }
         $9_1 = ($9_1 >>> 0 < 3069 ? $9_1 : 3069) - 2046 | 0;
         $0_1 = infinity;
         break label$55;
        }
        $0_1 = 1.0;
        if (($9_1 | 0) > -1023) {
         break label$55
        }
        if ($9_1 >>> 0 > 4294965304) {
         $9_1 = $9_1 + 969 | 0;
         $0_1 = 2.004168360008973e-292;
         break label$55;
        }
        $9_1 = ($9_1 >>> 0 > 4294964336 ? $9_1 : -2960) + 1938 | 0;
        $0_1 = 0.0;
       }
       $2_1 = $9_1 + 1023 << 20;
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, $2_1 | 0);
       $0_1 = $0_1 * +wasm2js_scratch_load_f64();
       label$60 : {
        label$61 : {
         if ($4_1 & 1) {
          $3 = $4_1
         } else {
          HEAPF64[($4_1 << 3) + $7 >> 3] = $0_1 * +($3 | 0);
          if (!$4_1) {
           break label$61
          }
          $0_1 = $0_1 * 5.9604644775390625e-08;
          $3 = $4_1 - 1 | 0;
         }
         $5_1 = $3 + 1 | 0;
         $2_1 = ($7 + ($3 << 2) | 0) + 476 | 0;
         $3 = ($7 + ($3 << 3) | 0) - 8 | 0;
         while (1) {
          $6 = $0_1 * 5.9604644775390625e-08;
          HEAPF64[$3 >> 3] = $6 * +HEAP32[$2_1 >> 2];
          HEAPF64[$3 + 8 >> 3] = $0_1 * +HEAP32[$2_1 + 4 >> 2];
          $2_1 = $2_1 - 8 | 0;
          $3 = $3 - 16 | 0;
          $0_1 = $6 * 5.9604644775390625e-08;
          $5_1 = $5_1 - 2 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
         $2_1 = $4_1;
         break label$60;
        }
        $2_1 = 0;
       }
       $8 = ($2_1 << 3) + $7 | 0;
       while (1) {
        $13_1 = $2_1;
        $10_1 = $4_1 - $2_1 | 0;
        $2_1 = ($10_1 | 0) > ($17_1 | 0) ? $17_1 : $10_1;
        label$66 : {
         if (($2_1 | 0) < 0) {
          $0_1 = 0.0;
          break label$66;
         }
         $3 = $2_1 + 1 | 0;
         $5_1 = $3 & 3;
         label$68 : {
          if ($2_1 >>> 0 < 3) {
           $20 = 0;
           $0_1 = 0.0;
           break label$68;
          }
          $0_1 = 0.0;
          $2_1 = 0;
          $20 = $3 & -4;
          $11_1 = $20;
          while (1) {
           $3 = $2_1 + $8 | 0;
           $0_1 = HEAPF64[$2_1 + 71064 >> 3] * HEAPF64[$3 + 24 >> 3] + (HEAPF64[$2_1 + 71056 >> 3] * HEAPF64[$3 + 16 >> 3] + (HEAPF64[$2_1 + 71048 >> 3] * HEAPF64[$3 + 8 >> 3] + (HEAPF64[$2_1 + 71040 >> 3] * HEAPF64[$3 >> 3] + $0_1)));
           $2_1 = $2_1 + 32 | 0;
           $11_1 = $11_1 - 4 | 0;
           if ($11_1) {
            continue
           }
           break;
          };
          if (!$5_1) {
           break label$66
          }
         }
         $2_1 = $20 << 3;
         while (1) {
          $0_1 = HEAPF64[$2_1 + 71040 >> 3] * HEAPF64[$2_1 + $8 >> 3] + $0_1;
          $2_1 = $2_1 + 8 | 0;
          $5_1 = $5_1 - 1 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
        }
        HEAPF64[($7 + 160 | 0) + ($10_1 << 3) >> 3] = $0_1;
        $8 = $8 - 8 | 0;
        $2_1 = $13_1 - 1 | 0;
        if (($13_1 | 0) > 0) {
         continue
        }
        break;
       };
      }
      label$89 : {
       if (($4_1 | 0) < 0) {
        $0_1 = 0.0;
        break label$89;
       }
       $5_1 = $4_1 + 1 & 3;
       label$91 : {
        if (!$5_1) {
         $0_1 = 0.0;
         $2_1 = $4_1;
         break label$91;
        }
        $2_1 = ($7 + 160 | 0) + ($4_1 << 3) | 0;
        $0_1 = 0.0;
        $3 = $5_1;
        while (1) {
         $0_1 = $0_1 + HEAPF64[$2_1 >> 3];
         $2_1 = $2_1 - 8 | 0;
         $3 = $3 - 1 | 0;
         if ($3) {
          continue
         }
         break;
        };
        $2_1 = $4_1 - $5_1 | 0;
       }
       if ($4_1 >>> 0 < 3) {
        break label$89
       }
       $3 = $2_1 - 3 | 0;
       if (!($3 & 4)) {
        $5_1 = ($7 + 160 | 0) + ($2_1 << 3) | 0;
        $0_1 = $0_1 + HEAPF64[$5_1 >> 3] + HEAPF64[$5_1 - 8 >> 3] + HEAPF64[$5_1 - 16 >> 3] + HEAPF64[$5_1 - 24 >> 3];
        $2_1 = $2_1 - 4 | 0;
       }
       if ($3 >>> 0 < 4) {
        break label$89
       }
       $3 = $2_1 + 1 | 0;
       $2_1 = ($7 + ($2_1 << 3) | 0) + 104 | 0;
       while (1) {
        $0_1 = $0_1 + HEAPF64[$2_1 + 56 >> 3] + HEAPF64[$2_1 + 48 >> 3] + HEAPF64[$2_1 + 40 >> 3] + HEAPF64[$2_1 + 32 >> 3] + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 >> 3];
        $2_1 = $2_1 + -64 | 0;
        $3 = $3 - 8 | 0;
        if ($3) {
         continue
        }
        break;
       };
      }
      HEAPF64[$16_1 >> 3] = $19_1 ? -$0_1 : $0_1;
      $0_1 = HEAPF64[$7 + 160 >> 3] - $0_1;
      label$96 : {
       if (($4_1 | 0) <= 0) {
        break label$96
       }
       $3 = $4_1 & 3;
       $15_1 = $7 + 160 | 0;
       if (($4_1 | 0) >= 4) {
        $8 = 1;
        $11_1 = $4_1 - 4 | 0;
        $2_1 = $11_1 >>> 2 | 0;
        label$98 : {
         if ($2_1) {
          $5_1 = $2_1 + 1 & 2147483646;
          $8 = $5_1 << 2 | 1;
          $2_1 = $7 + 160 | 0;
          while (1) {
           $0_1 = $0_1 + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 32 >> 3] + HEAPF64[$2_1 + 40 >> 3] + HEAPF64[$2_1 + 48 >> 3] + HEAPF64[$2_1 + 56 >> 3];
           $2_1 = $2_1 - -64 | 0;
           $0_1 = $0_1 + HEAPF64[$2_1 >> 3];
           $5_1 = $5_1 - 2 | 0;
           if ($5_1) {
            continue
           }
           break;
          };
          if ($11_1 & 4) {
           break label$98
          }
         }
         $2_1 = ($7 + 160 | 0) + ($8 << 3) | 0;
         $0_1 = $0_1 + HEAPF64[$2_1 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 24 >> 3];
        }
        if (!$3) {
         break label$96
        }
        $2_1 = $4_1 & 2147483644 | 1;
       } else {
        $2_1 = 1
       }
       $2_1 = $15_1 + ($2_1 << 3) | 0;
       while (1) {
        $0_1 = $0_1 + HEAPF64[$2_1 >> 3];
        $2_1 = $2_1 + 8 | 0;
        $3 = $3 - 1 | 0;
        if ($3) {
         continue
        }
        break;
       };
      }
      HEAPF64[$16_1 + 8 >> 3] = $19_1 ? -$0_1 : $0_1;
      global$0 = $7 + 560 | 0;
      $2_1 = $22_1 & 7;
      break __inlined_func$59;
     }
     $3 = 0;
     $2_1 = $37;
     while (1) {
      $3 = $3 + 1 | 0;
      $5_1 = HEAP32[$2_1 >> 2];
      $2_1 = $2_1 - 4 | 0;
      if (!$5_1) {
       continue
      }
      break;
     };
     $10_1 = $3 + $4_1 | 0;
     $8 = ($4_1 + $11_1 << 3) + $38_1 | 0;
     while (1) {
      $13_1 = $4_1 + $11_1 | 0;
      $4_1 = $4_1 + 1 | 0;
      HEAPF64[($7 + 320 | 0) + ($13_1 << 3) >> 3] = HEAP32[($4_1 << 2) + $20 >> 2];
      label$104 : {
       if (($11_1 | 0) <= 0) {
        $0_1 = 0.0;
        break label$104;
       }
       label$106 : {
        if (!$23_1) {
         $2_1 = 0;
         $0_1 = 0.0;
         break label$106;
        }
        $0_1 = 0.0;
        $2_1 = $24_1;
        $3 = $8;
        $5_1 = $15_1;
        while (1) {
         $0_1 = HEAPF64[$2_1 + 8 >> 3] * HEAPF64[$3 >> 3] + (HEAPF64[$2_1 >> 3] * HEAPF64[$3 + 8 >> 3] + $0_1);
         $2_1 = $2_1 + 16 | 0;
         $3 = $3 - 16 | 0;
         $5_1 = $5_1 - 2 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
        $2_1 = $15_1;
        if (!$27_1) {
         break label$104
        }
       }
       $0_1 = HEAPF64[($2_1 << 3) + $24_1 >> 3] * HEAPF64[($7 + 320 | 0) + ($13_1 - $2_1 << 3) >> 3] + $0_1;
      }
      HEAPF64[($4_1 << 3) + $7 >> 3] = $0_1;
      $8 = $8 + 8 | 0;
      if (($4_1 | 0) < ($10_1 | 0)) {
       continue
      }
      break;
     };
     $4_1 = $10_1;
     continue;
    };
   }
   $0_1 = HEAPF64[$16_1 >> 3];
   if (($21_1 | 0) < 0) {
    HEAPF64[$1 >> 3] = -$0_1;
    HEAPF64[$1 + 8 >> 3] = -HEAPF64[$16_1 + 8 >> 3];
    $2_1 = 0 - $2_1 | 0;
    break label$1;
   }
   HEAPF64[$1 >> 3] = $0_1;
   HEAPF64[$1 + 8 >> 3] = HEAPF64[$16_1 + 8 >> 3];
  }
  global$0 = $16_1 + 48 | 0;
  return $2_1;
 }

 function $60($0_1) {
  var $1 = 0, $2_1 = 0.0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0.0, $8 = 0.0, $9_1 = 0, $10_1 = 0.0;
  label$1 : {
   label$2 : {
    label$3 : {
     wasm2js_scratch_store_f64(+$0_1);
     $5_1 = wasm2js_scratch_load_i32(1) | 0;
     $1 = wasm2js_scratch_load_i32(0) | 0;
     $3 = $1;
     $6 = 32;
     $1 = $6 & 31;
     label$4 : {
      label$5 : {
       if (($6 & 63) >>> 0 >= 32) {
        $3 = $5_1 >>> $1 | 0
       } else {
        $3 = ((1 << $1) - 1 & $5_1) << 32 - $1 | $3 >>> $1
       }
       $4_1 = $3 & 2147483647;
       if ($4_1 >>> 0 >= 1078159482) {
        if ($0_1 != $0_1) {
         break label$1
        }
        $3 = 0;
        if (!(($5_1 | 0) >= ($3 | 0) | ($5_1 | 0) > ($3 | 0))) {
         return -1.0
        }
        if (!($0_1 > 709.782712893384)) {
         break label$5
        }
        return $0_1 * 8988465674311579538646525.0e283;
       }
       if ($4_1 >>> 0 < 1071001155) {
        break label$3
       }
       if ($4_1 >>> 0 > 1072734897) {
        break label$5
       }
       if (!(0 >= ($5_1 | 0) & 0 | ($5_1 | 0) < ($9_1 | 0))) {
        $4_1 = 1;
        $8 = 1.9082149292705877e-10;
        $2_1 = $0_1 + -.6931471803691238;
        break label$4;
       }
       $4_1 = -1;
       $8 = -1.9082149292705877e-10;
       $2_1 = $0_1 + .6931471803691238;
       break label$4;
      }
      $10_1 = $0_1 * 1.4426950408889634;
      wasm2js_scratch_store_f64(.5);
      $6 = wasm2js_scratch_load_i32(1) | 0;
      $3 = wasm2js_scratch_load_i32(0) | 0;
      $1 = $6 & 2147483647;
      wasm2js_scratch_store_f64(+$0_1);
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      $9_1 = wasm2js_scratch_load_i32(0) & 0;
      $6 = $5_1 & -2147483648 | $1;
      wasm2js_scratch_store_i32(0, $3 | $9_1);
      wasm2js_scratch_store_i32(1, $6 | 0);
      $4_1 = ~~($10_1 + +wasm2js_scratch_load_f64());
      $2_1 = +($4_1 | 0);
      $8 = $2_1 * 1.9082149292705877e-10;
      $2_1 = $0_1 + $2_1 * -.6931471803691238;
     }
     $0_1 = $2_1 - $8;
     $8 = $2_1 - $0_1 - $8;
     break label$2;
    }
    if ($4_1 >>> 0 < 1016070144) {
     break label$1
    }
    $4_1 = 0;
   }
   $7 = $0_1 * .5;
   $2_1 = $0_1 * $7;
   $10_1 = $2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * -2.0109921818362437e-07 + 4.008217827329362e-06) + -7.93650757867488e-05) + 1.5873015872548146e-03) + -.03333333333333313) + 1.0;
   $7 = 3.0 - $10_1 * $7;
   $7 = $2_1 * (($10_1 - $7) / (6.0 - $0_1 * $7));
   if (!$4_1) {
    return $0_1 - ($0_1 * $7 - $2_1)
   }
   $2_1 = $0_1 * ($7 - $8) - $8 - $2_1;
   label$10 : {
    switch ($4_1 + 1 | 0) {
    case 0:
     return ($0_1 - $2_1) * .5 + -.5;
    case 2:
     if ($0_1 < -.25) {
      return ($2_1 - ($0_1 + .5)) * -2.0
     }
     $0_1 = $0_1 - $2_1;
     return $0_1 + $0_1 + 1.0;
    default:
     break label$10;
    };
   }
   $6 = 0;
   $3 = $4_1 + 1023 | 0;
   $9_1 = 52;
   $1 = $9_1 & 31;
   if ($9_1 >>> 0 >= 32) {
    $5_1 = $3 << $1;
    $3 = 0;
   } else {
    $5_1 = (1 << $1) - 1 & $3 >>> 32 - $1 | $6 << $1;
    $3 = $3 << $1;
   }
   wasm2js_scratch_store_i32(0, $3 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $8 = +wasm2js_scratch_load_f64();
   if ($4_1 >>> 0 >= 57) {
    $0_1 = $0_1 - $2_1 + 1.0;
    return (($4_1 | 0) == 1024 ? ($0_1 + $0_1) * 8988465674311579538646525.0e283 : $0_1 * $8) + -1.0;
   }
   $5_1 = 0;
   $6 = $4_1 ^ 1023;
   $1 = 20;
   if ($9_1 >>> 0 >= 32) {
    $3 = $6 << $1;
    $1 = 0;
   } else {
    $3 = (1 << $1) - 1 & $6 >>> 32 - $1 | $5_1 << $1;
    $1 = $6 << $1;
   }
   wasm2js_scratch_store_i32(0, $1 | 0);
   wasm2js_scratch_store_i32(1, $3 | 0);
   $7 = +wasm2js_scratch_load_f64();
   if ($4_1 >>> 0 <= 19) {
    $0_1 = 1.0 - $7 + ($0_1 - $2_1)
   } else {
    $0_1 = $0_1 - ($2_1 + $7) + 1.0
   }
   $0_1 = $0_1 * $8;
  }
  return $0_1;
 }

 function $62($0_1, $1) {
  var $2_1 = 0, $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0;
  $3 = $1;
  $5_1 = $0_1;
  $4_1 = 52;
  $2_1 = $4_1 & 31;
  if (($4_1 & 63) >>> 0 >= 32) {
   $3 = $3 >>> $2_1 | 0
  } else {
   $3 = ((1 << $2_1) - 1 & $3) << 32 - $2_1 | $5_1 >>> $2_1
  }
  $4_1 = $3 & 2047;
  label$1 : {
   if ($4_1 >>> 0 < 1023) {
    break label$1
   }
   $6 = 2;
   if ($4_1 >>> 0 > 1075) {
    break label$1
   }
   $6 = 0;
   $5_1 = 0;
   $3 = 1;
   $4_1 = 1075 - $4_1 | 0;
   $2_1 = $4_1 & 31;
   if (($4_1 & 63) >>> 0 >= 32) {
    $5_1 = $3 << $2_1;
    $7 = 0;
   } else {
    $5_1 = (1 << $2_1) - 1 & $3 >>> 32 - $2_1 | $5_1 << $2_1;
    $7 = $3 << $2_1;
   }
   $4_1 = -1;
   $2_1 = $7 + $4_1 | 0;
   $3 = $5_1;
   $5_1 = $3 - 1 | 0;
   $5_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
   if ($0_1 & $2_1 | $1 & $5_1) {
    break label$1
   }
   $6 = $0_1 & $7 | $1 & $3 ? 1 : 2;
  }
  return $6;
 }

 function __wasm_ctz_i32($0_1) {
  if ($0_1) {
   return 31 - Math_clz32($0_1 ^ $0_1 - 1) | 0
  }
  return 32;
 }

 function __wasm_i64_mul($0_1, $1, $2_1) {
  var $3 = 0, $4_1 = 0, $5_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $3 = $0_1 >>> 16 | 0;
  $5_1 = Math_imul($4_1, $3) + Math_imul($1, $2_1) | 0;
  $2_1 = $2_1 & 65535;
  $0_1 = $0_1 & 65535;
  $1 = Math_imul($2_1, $0_1);
  $2_1 = ($1 >>> 16 | 0) + Math_imul($2_1, $3) | 0;
  $3 = $5_1 + ($2_1 >>> 16 | 0) | 0;
  $2_1 = Math_imul($0_1, $4_1) + ($2_1 & 65535) | 0;
  i64toi32_i32$HIGH_BITS = $3 + ($2_1 >>> 16 | 0) | 0;
  return $1 & 65535 | $2_1 << 16;
 }

 function __wasm_i64_udiv($0_1, $1, $2_1) {
  var $3 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $6 = $0_1;
  __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E : {
   label$1 : {
    label$2 : {
     label$3 : {
      label$4 : {
       label$5 : {
        label$6 : {
         label$7 : {
          label$9 : {
           label$11 : {
            $5_1 = $1;
            if ($5_1) {
             $7 = $2_1;
             if (!$7) {
              break label$11
             }
             break label$9;
            }
            $5_1 = ($6 >>> 0) / ($2_1 >>> 0) | 0;
            i64toi32_i32$HIGH_BITS = 0;
            $3 = $5_1;
            break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E;
           }
           if (!$6) {
            break label$7
           }
           break label$6;
          }
          if (!($7 & $7 - 1)) {
           break label$5
          }
          $5_1 = (Math_clz32($7) + 33 | 0) - Math_clz32($5_1) | 0;
          $7 = 0 - $5_1 | 0;
          break label$3;
         }
         $12_1 = ($5_1 >>> 0) / 0 | 0;
         i64toi32_i32$HIGH_BITS = 0;
         $3 = $12_1;
         break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E;
        }
        $5_1 = 32 - Math_clz32($5_1) | 0;
        if ($5_1 >>> 0 < 31) {
         break label$4
        }
        break label$2;
       }
       if (($7 | 0) == 1) {
        break label$1
       }
       $2_1 = __wasm_ctz_i32($7);
       $0_1 = $1;
       $3 = $6;
       $4_1 = $2_1 & 31;
       if (($2_1 & 63) >>> 0 >= 32) {
        $3 = $0_1 >>> $4_1 | 0
       } else {
        $8 = $0_1 >>> $4_1 | 0;
        $3 = ((1 << $4_1) - 1 & $0_1) << 32 - $4_1 | $3 >>> $4_1;
       }
       i64toi32_i32$HIGH_BITS = $8;
       break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E;
      }
      $7 = 63 - $5_1 | 0;
      $5_1 = $5_1 + 1 | 0;
     }
     $3 = $1;
     $9_1 = $5_1 & 63;
     $4_1 = $9_1 & 31;
     if (($9_1 & 63) >>> 0 >= 32) {
      $10_1 = $3 >>> $4_1 | 0
     } else {
      $8 = $3 >>> $4_1 | 0;
      $10_1 = ((1 << $4_1) - 1 & $3) << 32 - $4_1 | $0_1 >>> $4_1;
     }
     $12_1 = $8;
     $8 = $1;
     $3 = $6;
     $9_1 = $7 & 63;
     $4_1 = $9_1 & 31;
     if (($9_1 & 63) >>> 0 >= 32) {
      $0_1 = $3 << $4_1;
      $6 = 0;
     } else {
      $0_1 = (1 << $4_1) - 1 & $3 >>> 32 - $4_1 | $8 << $4_1;
      $6 = $3 << $4_1;
     }
     $1 = $0_1;
     if ($5_1) {
      $4_1 = $2_1 - 1 | 0;
      $7 = $4_1;
      $4_1 = ($4_1 | 0) != -1 ? 0 : -1;
      while (1) {
       $0_1 = $10_1;
       $8 = $12_1 << 1 | $0_1 >>> 31;
       $10_1 = $0_1 << 1 | $1 >>> 31;
       $3 = $10_1;
       $0_1 = $7;
       $11_1 = $4_1 - (($0_1 >>> 0 < $3 >>> 0) + $8 | 0) >> 31;
       $9_1 = $11_1 & $2_1;
       $10_1 = $3 - $9_1 | 0;
       $12_1 = $8 - ($3 >>> 0 < $9_1 >>> 0) | 0;
       $0_1 = $1 << 1 | $6 >>> 31;
       $6 = $13_1 | $6 << 1;
       $1 = $0_1;
       $11_1 = $11_1 & 1;
       $13_1 = $11_1;
       $5_1 = $5_1 - 1 | 0;
       if ($5_1) {
        continue
       }
       break;
      };
     }
     i64toi32_i32$HIGH_BITS = $1 << 1 | $6 >>> 31;
     $3 = $11_1 | $6 << 1;
     break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E;
    }
    $6 = 0;
    $1 = 0;
   }
   i64toi32_i32$HIGH_BITS = $1;
   $3 = $6;
  }
  return $3;
 }

 function __wasm_rotl_i32($0_1) {
  var $1 = 0;
  $1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1 & -2) << $1 | (-1 << $0_1 & -2) >>> $0_1;
 }

 bufferView = HEAPU8;
 initActiveSegments(env);
 var FUNCTION_TABLE = [null, $21, $42, $43, $44];
 function __wasm_memory_size() {
  return buffer.byteLength / 65536 | 0;
 }

 return {
  "memory": Object.create(Object.prototype, {
   "grow": {

   },
   "buffer": {
    "get": function () {
     return buffer;
    }

   }
  }),
  "__wasm_call_ctors": $0,
  "distances": $22,
  "terrain": $23,
  "clutter": $24,
  "zones": $25,
  "solve": $26
 };
}

  const unsupportedFd = () => 8; // WASI bad file descriptor. Solver performs no I/O.
  const engine = asmFunc({
    abort() { throw new Error('P.1812-6 runtime aborted.'); },
    fd_write:unsupportedFd, fd_seek:unsupportedFd, fd_close:unsupportedFd,
    random_get(offset, length) {
      if (!root.crypto?.getRandomValues) return 52;
      root.crypto.getRandomValues(new Uint8Array(engine.memory.buffer, offset, length));
      return 0;
    }
  });
  engine.__wasm_call_ctors();
  const memory = engine.memory.buffer, maxPoints = 32769;
  const arrays = {
    distance: new Float64Array(memory, engine.distances(), maxPoints),
    ground: new Float64Array(memory, engine.terrain(), maxPoints),
    clutter: new Float64Array(memory, engine.clutter(), maxPoints),
    zone: new Int32Array(memory, engine.zones(), maxPoints)
  };
  function loss(count, frequencyGHz, timePct, locationPct, txLat, txLon, rxLat, rxLon,
                txHeightM, rxHeightM, vertical, deltaN, n0, txCoastKm, rxCoastKm) {
    return engine.solve(count, frequencyGHz, timePct, locationPct, txLat, txLon, rxLat, rxLon,
      txHeightM, rxHeightM, vertical, deltaN, n0, txCoastKm, rxCoastKm);
  }
  root.P1812 = Object.freeze({...arrays, loss});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.P1812;
})(globalThis);
