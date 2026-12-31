// NTIA ITS Irregular Terrain Model. See tools/itm for source and build notices.
// LICENSE.md
// SOFTWARE DISCLAIMER / RELEASE
//
// This software was developed by employees of the National Telecommunications and Information Administration (NTIA), an agency of the Federal Government and is provided to you as a public service.  Pursuant to Title 17 United States Code Section 105, works of NTIA employees are not subject to copyright protection within the United States.
//
// The software is provided by NTIA “AS IS.”  NTIA MAKES NO WARRANTY OF ANY KIND, EXPRESS, IMPLIED OR STATUTORY, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTY OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT AND DATA ACCURACY. NTIA does not warrant or make any representations regarding the use of the software or the results thereof, including but not limited to the correctness, accuracy, reliability or usefulness of the software. 
//
// To the extent that NTIA holds rights in countries other than the United States, you are hereby granted the non-exclusive irrevocable and unconditional right to print, publish, prepare derivative works and distribute the NTIA software, in any medium, or authorize others to do so on your behalf, on a royalty-free basis throughout the World.
//
// You may improve, modify, and create derivative works of the software or any portion of the software, and you may copy and distribute such modifications or works. Modified works should carry a notice stating that you changed the software and should note the date and nature of any such change.
//
// You are solely responsible for determining the appropriateness of using and distributing the software and you assume all risks associated with its use, including but not limited to the risks and costs of program errors, compliance with applicable laws, damage to or loss of data, programs or equipment, and the unavailability or interruption of operation. This software is not intended to be used in any situation where a failure could cause risk of injury or damage to property. 
//
// Please provide appropriate acknowledgments of NTIA’s creation of the software in any copies or derivative works of this software.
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
  base64DecodeToExistingUint8Array(bufferView, 65536, "zczMzMysYEBmZmZmZiZaQDMzMzMz81FAAAAAAAAAAAAT8GskCcI1P3JRLSKKySs/XyUfuwuUJD8=");
  base64DecodeToExistingUint8Array(bufferView, 65606, "JMAAAAAAAAAEwAAAAAAAABRAAAAAAAAAAADXo3A9ClcjwNejcD0K1+O/KVyPwvUo9D/sUbgehWsiwNejcD0K1+O/9ihcj8L12L8zMzMzMzMJQGZmZmZmZilA4XoUrkdhIkAAAAAAAAAvQJqZmZmZGSJA4XoUrkdhIkDhehSuR+EGQDMzMzMzz4pAAAAAACCwAUEAAAAAIPELQQAAAAAgBxBBAAAAAECI9EAAAAAAIPELQQAAAAAgTAFBAAAAANjzQEEAAAAA4DoHQQAAAACADAlBAAAAAICbBkEAAAAAwK74QAAAAACADAlBAAAAAPBHE0EAAAAAAB4EQQAAAABAVQBBAAAAAICHAUEAAAAAgF34QAAAAACAEvhAAAAAAICHAUEAAAAAQG8EQQAAAADAZPxAAAAAAAAAAAAK16NwPQoBQEjhehSuRwVAcT0K16NwGECuR+F6FK7/P3E9CtejcAVAcT0K16NwG0CF61G4HgUhQA==");
  base64DecodeToExistingUint8Array(bufferView, 65989, "8GNArkfhehSuHkCamZmZmZkaQLgehetROCpApHA9CtejHEDD9Shcj8IkQJqZmZmZOWVA");
  base64DecodeToExistingUint8Array(bufferView, 66052, "sEInQQAAAAAAg/hAAAAAAMDeAEEAAAAA4PoAQQAAAABA4PZAAAAAAMDsBkEAAAAAEJwiQQ==");
  base64DecodeToExistingUint8Array(bufferView, 66117, "Lf5AAAAAAKAOBUEAAAAAwJANQQAAAADgMgBBAAAAAIDNBkEAAAAAALQEQQAAAADARf1A");
  base64DecodeToExistingUint8Array(bufferView, 66180, "QBL3QAAAAACApgBBAAAAAEDNBUEAAAAA4J4HQQAAAADgSwBBAAAAAECW+kAAAAAAgAb6QAAAAAAAAAAA4XoUrkfhAEB7FK5H4XobQClcj8L1KCRAcT0K16NwDUAAAAAAAAATQClcj8L1KCFAXI/C9SjcIEAAAAAAAAAAADMzMzMzk1lAj8L1KFwPL0AzMzMzMzMjQJqZmZmZ6WNAPQrXo3A9IEBxPQrXo/ArQOF6FK5HYSBA");
  base64DecodeToExistingUint8Array(bufferView, 66372, "yG8jQQAAAABg7gBBAAAAAKAtBEEAAAAAQFgcQQAAAAAAwfZAAAAAAABeCkEAAAAAQKAAQQ==");
  base64DecodeToExistingUint8Array(bufferView, 66436, "gHQAQQAAAACgigFBAAAAACCNC0EAAAAAwLr2QAAAAADglgBBAAAAAACOAkEAAAAAoAIHQQ==");
  base64DecodeToExistingUint8Array(bufferView, 66501, "V/dAAAAAAIAS+EAAAAAAQKr/QAAAAACA//ZAAAAAAICv+0AAAAAAwPT9QAAAAABAAf5AAAAAAAAAAAAv3SQGgZXzP28Sg8DKoek/FK5H4XoU9j8AAAAAAADwPy/dJAaBlfM/fT81XrpJ+D99PzVeukn4PwAAAAAAAAAAUI2XbhKD9D99PzVeukkBQFCNl24Sg/Q/AAAAAAAANEBQjZduEoP0P1CNl24Sg/Q/UI2XbhKD9D8=");
  base64DecodeToExistingUint8Array(bufferView, 66694, "8D8AAAAAAADwPwAAAAAAAPA/AAAAAAAA8D9xPQrXo3DtPwAAAAAAAPA/AAAAAAAA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 66758, "8D/D9Shcj8LtPwAAAAAAAPA/w/UoXI/C7T/D9Shcj8LtPwAAAAAAAPA/AAAAAAAA8D8AAAAAAAAAAE+7YQVnrN0/GC1EVPsh6T+b9oHSC3PvPxgtRFT7Ifk/4mUvIn8rejwHXBQzJqaBPL3L8HqIB3A8B1wUMyamkTwYLURU+yHpPxgtRFT7Iem/0iEzf3zZAkDSITN/fNkCwA==");
  base64DecodeToExistingUint8Array(bufferView, 66927, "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");
  base64DecodeToExistingUint8Array(bufferView, 69731, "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");
  base64DecodeToExistingUint8Array(bufferView, 74158, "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");
  base64DecodeToExistingUint8Array(bufferView, 76281, "yLnygizWv4BWNygktPo8AAAAAACA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 76313, "CFi/vdHVvyD34NgIpRy9AAAAAABg9j8=");
  base64DecodeToExistingUint8Array(bufferView, 76345, "WEUXd3bVv21QttWkYiO9AAAAAABA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 76377, "+C2HrRrVv9VnsJ7khOa8AAAAAAAg9j8=");
  base64DecodeToExistingUint8Array(bufferView, 76409, "eHeVX77Uv+A+KZNpGwS9AAAAAAAA9j8=");
  base64DecodeToExistingUint8Array(bufferView, 76441, "YBzCi2HUv8yETEgv2BM9AAAAAADg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76473, "qIaGMATUvzoLgu3zQtw8AAAAAADA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76505, "SGlVTKbTv2CUUYbGsSA9AAAAAACg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76537, "gJia3UfTv5KAxdRNWSU9AAAAAACA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76569, "IOG64ujSv9grt5keeyY9AAAAAABg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76601, "iN4TWonSvz+wz7YUyhU9AAAAAABg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76633, "iN4TWonSvz+wz7YUyhU9AAAAAABA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76665, "eM/7QSnSv3baUygkWha9AAAAAAAg9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76697, "mGnBmMjRvwRU52i8rx+9AAAAAAAA9T8=");
  base64DecodeToExistingUint8Array(bufferView, 76729, "qKurXGfRv/CogjPGHx89AAAAAADg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76761, "SK75iwXRv2ZaBf3EqCa9AAAAAADA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76793, "kHPiJKPQvw4D9H7uawy9AAAAAACg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76825, "0LSUJUDQv38t9J64NvC8AAAAAACg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76857, "0LSUJUDQv38t9J64NvC8AAAAAACA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76889, "QF5tGLnPv4c8masqVw09AAAAAABg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76921, "YNzLrfDOvySvhpy3Jis9AAAAAABA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76953, "8CpuByfOvxD/P1RPLxe9AAAAAAAg9D8=");
  base64DecodeToExistingUint8Array(bufferView, 76985, "wE9rIVzNvxtoyruRuiE9AAAAAAAA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 77017, "oJrH94/MvzSEn2hPeSc9AAAAAAAA9D8=");
  base64DecodeToExistingUint8Array(bufferView, 77049, "oJrH94/MvzSEn2hPeSc9AAAAAADg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77081, "kC10hsLLv4+3izGwThk9AAAAAADA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77113, "wIBOyfPKv2aQzT9jTro8AAAAAACg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77145, "sOIfvCPKv+rBRtxkjCW9AAAAAACg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77177, "sOIfvCPKv+rBRtxkjCW9AAAAAACA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77209, "UPScWlLJv+PUwQTZ0Sq9AAAAAABg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77241, "0CBloH/Ivwn623+/vSs9AAAAAABA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77273, "4BACiavHv1hKU3KQ2ys9AAAAAABA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77305, "4BACiavHv1hKU3KQ2ys9AAAAAAAg8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77337, "0BnnD9bGv2bisqNq5BC9AAAAAAAA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77369, "kKdwMP/FvzlQEJ9Dnh69AAAAAAAA8z8=");
  base64DecodeToExistingUint8Array(bufferView, 77401, "kKdwMP/FvzlQEJ9Dnh69AAAAAADg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77433, "sKHj5SbFv49bB5CL3iC9AAAAAADA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77465, "gMtsK03Evzx4NWHBDBc9AAAAAADA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77497, "gMtsK03Evzx4NWHBDBc9AAAAAACg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77529, "kB4g/HHDvzpUJ02GePE8AAAAAACA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77561, "8B/4UpXCvwjEcRcwjSS9AAAAAABg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77593, "YC/VKrfBv5ajERikgC69AAAAAABg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77625, "YC/VKrfBv5ajERikgC69AAAAAABA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77657, "kNB8ftfAv/Rb6IiWaQo9AAAAAABA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77689, "kNB8ftfAv/Rb6IiWaQo9AAAAAAAg8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77721, "4Nsxkey/v/Izo1xUdSW9AAAAAAAA8j8=");
  base64DecodeToExistingUint8Array(bufferView, 77754, "K24HJ76/PADwKiw0Kj0AAAAAAADyPw==");
  base64DecodeToExistingUint8Array(bufferView, 77786, "K24HJ76/PADwKiw0Kj0AAAAAAODxPw==");
  base64DecodeToExistingUint8Array(bufferView, 77817, "wFuPVF68vwa+X1hXDB29AAAAAADA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 77849, "4Eo6bZK6v8iqW+g1OSU9AAAAAADA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 77881, "4Eo6bZK6v8iqW+g1OSU9AAAAAACg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 77913, "oDHWRcO4v2hWL00pfBM9AAAAAACg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 77945, "oDHWRcO4v2hWL00pfBM9AAAAAACA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 77977, "YOWK0vC2v9pzM8k3lya9AAAAAABg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78009, "IAY/Bxu1v1dexmFbAh89AAAAAABg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78041, "IAY/Bxu1v1dexmFbAh89AAAAAABA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78073, "4BuW10Gzv98T+czaXiw9AAAAAABA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78105, "4BuW10Gzv98T+czaXiw9AAAAAAAg8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78137, "gKPuNmWxvwmjj3ZefBQ9AAAAAAAA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78169, "gBHAMAqvv5GONoOeWS09AAAAAAAA8T8=");
  base64DecodeToExistingUint8Array(bufferView, 78201, "gBHAMAqvv5GONoOeWS09AAAAAADg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78233, "gBlx3UKrv0xw1uV6ghw9AAAAAADg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78265, "gBlx3UKrv0xw1uV6ghw9AAAAAADA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78297, "wDL2WHSnv+6h8jRG/Cy9AAAAAADA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78329, "wDL2WHSnv+6h8jRG/Cy9AAAAAACg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78361, "wP65h56jv6r+JvW3AvU8AAAAAACg8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78393, "wP65h56jv6r+JvW3AvU8AAAAAACA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78426, "eA6bgp+/5Al+fCaAKb0AAAAAAIDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78458, "eA6bgp+/5Al+fCaAKb0AAAAAAGDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78489, "gNUHG7mXvzmm+pNUjSi9AAAAAABA8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78522, "/LCowI+/nKbT9nwe37wAAAAAAEDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78554, "/LCowI+/nKbT9nwe37wAAAAAACDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78586, "EGsq4H+/5EDaDT/iGb0AAAAAACDwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78618, "EGsq4H+/5EDaDT/iGb0AAAAAAADwPw==");
  base64DecodeToExistingUint8Array(bufferView, 78670, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 78701, "wO8/");
  base64DecodeToExistingUint8Array(bufferView, 78714, "iXUVEIA/6CudmWvHEL0AAAAAAIDvPw==");
  base64DecodeToExistingUint8Array(bufferView, 78745, "gJNYViCQP9L34gZb3CO9AAAAAABA7z8=");
  base64DecodeToExistingUint8Array(bufferView, 78778, "ySglSZg/NAxaMrqgKr0AAAAAAADvPw==");
  base64DecodeToExistingUint8Array(bufferView, 78809, "QOeJXUGgP1PX8VzAEQE9AAAAAADA7j8=");
  base64DecodeToExistingUint8Array(bufferView, 78842, "LtSuZqQ/KP29dXMWLL0AAAAAAIDuPw==");
  base64DecodeToExistingUint8Array(bufferView, 78873, "wJ8UqpSoP30mWtCVeRm9AAAAAABA7j8=");
  base64DecodeToExistingUint8Array(bufferView, 78905, "wN3Nc8usPwco2EfyaBq9AAAAAAAg7j8=");
  base64DecodeToExistingUint8Array(bufferView, 78937, "wAbAMequP3s7yU8+EQ69AAAAAADg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 78969, "YEbRO5exP5ueDVZdMiW9AAAAAACg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 79001, "4NGn9b2zP9dO26VeyCw9AAAAAABg7T8=");
  base64DecodeToExistingUint8Array(bufferView, 79033, "oJdNWum1Px4dXTwGaSy9AAAAAABA7T8=");
  base64DecodeToExistingUint8Array(bufferView, 79065, "wOoK0wC3PzLtnamNHuw8AAAAAAAA7T8=");
  base64DecodeToExistingUint8Array(bufferView, 79097, "QFldXjO5P9pHvTpcESM9AAAAAADA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 79129, "YK2NyGq7P+Vo9yuAkBO9AAAAAACg7D8=");
  base64DecodeToExistingUint8Array(bufferView, 79161, "QLwBWIi8P9OsWsbRRiY9AAAAAABg7D8=");
  base64DecodeToExistingUint8Array(bufferView, 79193, "IAqDOce+P+BF5q9owC29AAAAAABA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 79225, "4Ns5kei/P/0KoU/WNCW9AAAAAAAA7D8=");
  base64DecodeToExistingUint8Array(bufferView, 79257, "4CeCjhfBP/IHLc547yE9AAAAAADg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 79289, "8CN+K6rBPzSZOESOpyw9AAAAAACg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 79321, "gIYMYdHCP6G0gctsnQM9AAAAAACA6z8=");
  base64DecodeToExistingUint8Array(bufferView, 79353, "kBWw/GXDP4lySyOoL8Y8AAAAAABA6z8=");
  base64DecodeToExistingUint8Array(bufferView, 79385, "sDODPZHEP3i2/VR5gyU9AAAAAAAg6z8=");
  base64DecodeToExistingUint8Array(bufferView, 79417, "sKHk5SfFP8d9aeXoMyY9AAAAAADg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 79449, "EIy+TlfGP3guPCyLzxk9AAAAAADA6j8=");
  base64DecodeToExistingUint8Array(bufferView, 79481, "cHWLEvDGP+EhnOWNESW9AAAAAACg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 79513, "UESFjYnHPwVDkXAQZhy9AAAAAABg6j8=");
  base64DecodeToExistingUint8Array(bufferView, 79546, "Oeuvvsg/0SzpqlQ9B70AAAAAAEDqPw==");
  base64DecodeToExistingUint8Array(bufferView, 79578, "99xaWsk/b/+gWCjyBz0AAAAAAADqPw==");
  base64DecodeToExistingUint8Array(bufferView, 79609, "4Io87ZPKP2khVlBDcii9AAAAAADg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79641, "0FtX2DHLP6rhrE6NNQy9AAAAAADA6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79673, "4Ds4h9DLP7YSVFnESy29AAAAAACg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79705, "EPDG+2/MP9IrlsVy7PG8AAAAAABg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79737, "kNSwPbHNPzWwFfcq/yq9AAAAAABA6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79769, "EOf/DlPOPzD0QWAnEsI8AAAAAAAg6T8=");
  base64DecodeToExistingUint8Array(bufferView, 79802, "3eSt9c4/EY67ZRUhyrwAAAAAAADpPw==");
  base64DecodeToExistingUint8Array(bufferView, 79833, "sLNsHJnPPzDfDMrsyxs9AAAAAADA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 79865, "WE1gOHHQP5FO7RbbnPg8AAAAAACg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 79897, "YGFnLcTQP+nqPBaLGCc9AAAAAACA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 79929, "6CeCjhfRPxzwpWMOISy9AAAAAABg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 79961, "+KzLXGvRP4EWpffNmis9AAAAAABA6D8=");
  base64DecodeToExistingUint8Array(bufferView, 79993, "aFpjmb/RP7e9R1Htpiw9AAAAAAAg6D8=");
  base64DecodeToExistingUint8Array(bufferView, 80025, "uA5tRRTSP+q6Rrrehwo9AAAAAADg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80057, "kNx88L7SP/QEUEr6nCo9AAAAAADA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80089, "YNPh8RTTP7g8IdN64ii9AAAAAACg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80121, "EL52Z2vTP8h38bDNbhE9AAAAAACA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80153, "MDN3UsLTP1y9BrZUOxg9AAAAAABg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80185, "6NUjtBnUP53gkOw25Ag9AAAAAABA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80217, "yHHCjXHUP3XWZwnOJy+9AAAAAAAg5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80249, "MBee4MnUP6TYChuJIC69AAAAAAAA5z8=");
  base64DecodeToExistingUint8Array(bufferView, 80281, "oDgHriLVP1nHZIFwvi49AAAAAADg5j8=");
  base64DecodeToExistingUint8Array(bufferView, 80313, "0MhT93vVP+9AXe7trR89AAAAAADA5j8=");
  base64DecodeToExistingUint8Array(bufferView, 80345, "YFnfvdXVP9xlpAgqCwq9");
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

function asmFunc(env) {
 var buffer = new ArrayBuffer(393216);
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
 var fimport$0 = env.random_get;
 var global$0 = 65536;
 function $0() {
  var $0_1 = 0, $1_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $1_1 = fimport$0($0_1 + 12 | 0, 4) | 0;
  HEAP32[85646] = $1_1 & 65535 ? -649668136 : HEAP32[$0_1 + 12 >> 2];
  global$0 = $0_1 + 16 | 0;
 }

 function $1($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0.0, $17_1 = 0, $18_1 = 0, $19 = 0.0, $20 = 0.0, $21_1 = 0.0, $22_1 = 0.0;
  $16_1 = Math_abs($4_1);
  $19 = Math_abs($3_1);
  $20 = $3_1 != $3_1 ? $16_1 : $16_1 > $19 ? $16_1 : $19;
  wasm2js_scratch_store_f64(+$20);
  $10_1 = wasm2js_scratch_load_i32(1) | 0;
  $11_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = $11_1;
  $17_1 = $10_1;
  $7_1 = $5_1;
  $6_1 = 52;
  $8_1 = $6_1 & 31;
  if (($6_1 & 63) >>> 0 >= 32) {
   $13_1 = $10_1 >>> $8_1 | 0
  } else {
   $9_1 = $10_1 >>> $8_1 | 0;
   $13_1 = ((1 << $8_1) - 1 & $10_1) << 32 - $8_1 | $7_1 >>> $8_1;
  }
  $12_1 = $9_1;
  label$1 : {
   if (($13_1 | 0) == 2047 & !$9_1) {
    break label$1
   }
   $18_1 = $20 == 0.0;
   $20 = -infinity;
   if ($18_1) {
    break label$1
   }
   if ($12_1 | $13_1) {
    $20 = +($13_1 - 1023 | 0);
    break label$1;
   }
   $9_1 = $17_1;
   $7_1 = Math_clz32($10_1);
   $13_1 = ($7_1 | 0) == 32 ? Math_clz32($11_1) + 32 | 0 : $7_1;
   $7_1 = -11;
   $8_1 = $13_1 + $7_1 | 0;
   $5_1 = 0;
   $5_1 = $11_1;
   $7_1 = $8_1;
   $10_1 = $7_1 & 31;
   if (($7_1 & 63) >>> 0 >= 32) {
    $6_1 = $5_1 << $10_1;
    $9_1 = 0;
   } else {
    $6_1 = (1 << $10_1) - 1 & $5_1 >>> 32 - $10_1 | $9_1 << $10_1;
    $9_1 = $5_1 << $10_1;
   }
   $7_1 = 52;
   $10_1 = $7_1 & 31;
   if (($7_1 & 63) >>> 0 >= 32) {
    $5_1 = $6_1 >>> $10_1 | 0
   } else {
    $5_1 = ((1 << $10_1) - 1 & $6_1) << 32 - $10_1 | $9_1 >>> $10_1
   }
   $20 = +((($5_1 & 2047) - $13_1 | 0) - 1012 | 0);
  }
  wasm2js_scratch_store_f64(+$20);
  $5_1 = wasm2js_scratch_load_i32(1) | 0;
  $6_1 = wasm2js_scratch_load_i32(0) | 0;
  $7_1 = 1;
  $10_1 = $7_1;
  if (($7_1 & 63) >>> 0 >= 32) {
   $9_1 = $6_1 << $10_1;
   $5_1 = 0;
  } else {
   $9_1 = (1 << $10_1) - 1 & $6_1 >>> 32 - $10_1 | $5_1 << $10_1;
   $5_1 = $6_1 << $10_1;
  }
  $6_1 = -2097153;
  label$3 : {
   if (!(($9_1 | 0) == ($6_1 | 0) | $9_1 >>> 0 < $6_1 >>> 0)) {
    $18_1 = 0;
    break label$3;
   }
   $18_1 = ~~$20;
   $14_1 = 0 - $18_1 | 0;
   label$5 : {
    if ($3_1 == 0.0) {
     break label$5
    }
    wasm2js_scratch_store_f64(+$3_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $13_1 = wasm2js_scratch_load_i32(0) | 0;
    $9_1 = $13_1;
    $12_1 = $5_1;
    $7_1 = $9_1;
    $6_1 = 52;
    $10_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $5_1 = $5_1 >>> $10_1 | 0
    } else {
     $5_1 = ((1 << $10_1) - 1 & $5_1) << 32 - $10_1 | $7_1 >>> $10_1
    }
    $15_1 = $5_1 & 2047;
    if (($15_1 | 0) == 2047) {
     break label$5
    }
    $11_1 = $13_1;
    $17_1 = $12_1 & 1048575;
    if (!$15_1) {
     $6_1 = Math_clz32($17_1);
     $5_1 = ($6_1 | 0) == 32 ? Math_clz32($11_1) + 32 | 0 : $6_1;
     $15_1 = 12 - $5_1 | 0;
     $8_1 = 0;
     $6_1 = -11;
     $10_1 = $5_1 + $6_1 | 0;
     $6_1 = $10_1;
     $5_1 = $17_1;
     $8_1 = $11_1;
     $7_1 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $9_1 = $8_1 << $7_1;
      $11_1 = 0;
     } else {
      $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
      $11_1 = $8_1 << $7_1;
     }
     $17_1 = $9_1 & -1048577;
    }
    $5_1 = $14_1 + $15_1 | 0;
    $15_1 = ($14_1 | 0) < 0 ^ ($5_1 | 0) < ($15_1 | 0) ? $5_1 >> 31 ^ -2147483648 : $5_1;
    if (($15_1 | 0) >= 2047) {
     wasm2js_scratch_store_f64(8988465674311579538646525.0e283);
     $8_1 = wasm2js_scratch_load_i32(1) | 0;
     $9_1 = wasm2js_scratch_load_i32(0) | 0;
     $12_1 = $8_1 & 2147483647;
     wasm2js_scratch_store_f64(+$3_1);
     $5_1 = wasm2js_scratch_load_i32(1) | 0;
     $6_1 = wasm2js_scratch_load_i32(0) & 0;
     $8_1 = $5_1 & -2147483648 | $12_1;
     wasm2js_scratch_store_i32(0, $9_1 | $6_1);
     wasm2js_scratch_store_i32(1, $8_1 | 0);
     $3_1 = +wasm2js_scratch_load_f64();
     $3_1 = $3_1 + $3_1;
     break label$5;
    }
    $13_1 = 0;
    $12_1 = $12_1 & -2147483648;
    if (($15_1 | 0) <= 0) {
     $8_1 = $12_1 | $17_1 | 1048576;
     wasm2js_scratch_store_i32(0, $13_1 | $11_1);
     wasm2js_scratch_store_i32(1, $8_1 | 0);
     $3_1 = +wasm2js_scratch_load_f64();
     $8_1 = 0;
     $9_1 = (($15_1 | 0) > -1021 ? $15_1 : -1021) + 1022 | 0;
     $6_1 = 52;
     $7_1 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $5_1 = $9_1 << $7_1;
      $11_1 = 0;
     } else {
      $5_1 = (1 << $7_1) - 1 & $9_1 >>> 32 - $7_1 | $8_1 << $7_1;
      $11_1 = $9_1 << $7_1;
     }
     wasm2js_scratch_store_i32(0, $11_1 | 0);
     wasm2js_scratch_store_i32(1, $5_1 | 0);
     $3_1 = $3_1 * +wasm2js_scratch_load_f64();
     break label$5;
    }
    $5_1 = 0;
    $8_1 = $15_1;
    $6_1 = 52;
    $7_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $9_1 = $8_1 << $7_1;
     $5_1 = 0;
    } else {
     $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
     $5_1 = $8_1 << $7_1;
    }
    $8_1 = $9_1 | $12_1;
    $9_1 = $11_1 | ($5_1 | $13_1);
    $5_1 = $8_1 | $17_1;
    wasm2js_scratch_store_i32(0, $9_1 | 0);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $3_1 = +wasm2js_scratch_load_f64();
   }
   if ($4_1 == 0.0) {
    break label$3
   }
   wasm2js_scratch_store_f64(+$4_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $13_1 = wasm2js_scratch_load_i32(0) | 0;
   $9_1 = $13_1;
   $12_1 = $5_1;
   $8_1 = $9_1;
   $6_1 = 52;
   $7_1 = $6_1 & 31;
   if (($6_1 & 63) >>> 0 >= 32) {
    $5_1 = $5_1 >>> $7_1 | 0
   } else {
    $5_1 = ((1 << $7_1) - 1 & $5_1) << 32 - $7_1 | $8_1 >>> $7_1
   }
   $15_1 = $5_1 & 2047;
   if (($15_1 | 0) == 2047) {
    break label$3
   }
   $11_1 = $13_1;
   $17_1 = $12_1 & 1048575;
   if (!$15_1) {
    $8_1 = $17_1;
    $6_1 = Math_clz32($8_1);
    $5_1 = ($6_1 | 0) == 32 ? Math_clz32($11_1) + 32 | 0 : $6_1;
    $15_1 = 12 - $5_1 | 0;
    $10_1 = 0;
    $6_1 = -11;
    $7_1 = $5_1 + $6_1 | 0;
    $5_1 = $8_1;
    $10_1 = $11_1;
    $8_1 = $7_1 & 31;
    if (($7_1 & 63) >>> 0 >= 32) {
     $9_1 = $10_1 << $8_1;
     $11_1 = 0;
    } else {
     $9_1 = (1 << $8_1) - 1 & $10_1 >>> 32 - $8_1 | $5_1 << $8_1;
     $11_1 = $10_1 << $8_1;
    }
    $17_1 = $9_1 & -1048577;
   }
   $5_1 = $14_1 + $15_1 | 0;
   $14_1 = ($14_1 | 0) < 0 ^ ($5_1 | 0) < ($15_1 | 0) ? $5_1 >> 31 ^ -2147483648 : $5_1;
   if (($14_1 | 0) >= 2047) {
    wasm2js_scratch_store_f64(8988465674311579538646525.0e283);
    $10_1 = wasm2js_scratch_load_i32(1) | 0;
    $9_1 = wasm2js_scratch_load_i32(0) | 0;
    $12_1 = $10_1 & 2147483647;
    wasm2js_scratch_store_f64(+$4_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $10_1 = $12_1 | $5_1 & -2147483648;
    wasm2js_scratch_store_i32(0, $9_1 | $6_1);
    wasm2js_scratch_store_i32(1, $10_1 | 0);
    $4_1 = +wasm2js_scratch_load_f64();
    $4_1 = $4_1 + $4_1;
    break label$3;
   }
   $13_1 = 0;
   $12_1 = $12_1 & -2147483648;
   if (($14_1 | 0) <= 0) {
    $10_1 = $12_1 | $17_1 | 1048576;
    wasm2js_scratch_store_i32(0, $13_1 | $11_1);
    wasm2js_scratch_store_i32(1, $10_1 | 0);
    $4_1 = +wasm2js_scratch_load_f64();
    $10_1 = 0;
    $9_1 = (($14_1 | 0) > -1021 ? $14_1 : -1021) + 1022 | 0;
    $6_1 = 52;
    $8_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $5_1 = $9_1 << $8_1;
     $11_1 = 0;
    } else {
     $5_1 = (1 << $8_1) - 1 & $9_1 >>> 32 - $8_1 | $10_1 << $8_1;
     $11_1 = $9_1 << $8_1;
    }
    wasm2js_scratch_store_i32(0, $11_1 | 0);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $4_1 = $4_1 * +wasm2js_scratch_load_f64();
    break label$3;
   }
   $5_1 = 0;
   $10_1 = $14_1;
   $6_1 = 52;
   $8_1 = $6_1 & 31;
   if (($6_1 & 63) >>> 0 >= 32) {
    $9_1 = $10_1 << $8_1;
    $5_1 = 0;
   } else {
    $9_1 = (1 << $8_1) - 1 & $10_1 >>> 32 - $8_1 | $5_1 << $8_1;
    $5_1 = $10_1 << $8_1;
   }
   $10_1 = $9_1 | $12_1;
   $9_1 = $11_1 | ($5_1 | $13_1);
   $5_1 = $10_1 | $17_1;
   wasm2js_scratch_store_i32(0, $9_1 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $4_1 = +wasm2js_scratch_load_f64();
  }
  $18_1 = 0 - $18_1 | 0;
  $21_1 = $3_1 * $3_1 + $4_1 * $4_1;
  $16_1 = ($1_1 * $3_1 + $2_1 * $4_1) / $21_1;
  label$12 : {
   if ($16_1 == 0.0) {
    break label$12
   }
   wasm2js_scratch_store_f64(+$16_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $13_1 = wasm2js_scratch_load_i32(0) | 0;
   $9_1 = $13_1;
   $12_1 = $5_1;
   $10_1 = $9_1;
   $6_1 = 52;
   $8_1 = $6_1 & 31;
   if (($6_1 & 63) >>> 0 >= 32) {
    $5_1 = $5_1 >>> $8_1 | 0
   } else {
    $5_1 = ((1 << $8_1) - 1 & $5_1) << 32 - $8_1 | $10_1 >>> $8_1
   }
   $14_1 = $5_1 & 2047;
   if (($14_1 | 0) == 2047) {
    break label$12
   }
   $11_1 = $13_1;
   $17_1 = $12_1 & 1048575;
   if (!$14_1) {
    $6_1 = Math_clz32($17_1);
    $5_1 = ($6_1 | 0) == 32 ? Math_clz32($11_1) + 32 | 0 : $6_1;
    $14_1 = 12 - $5_1 | 0;
    $6_1 = -11;
    $8_1 = $5_1 + $6_1 | 0;
    $7_1 = 0;
    $6_1 = $8_1;
    $5_1 = $17_1;
    $7_1 = $11_1;
    $10_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $9_1 = $7_1 << $10_1;
     $11_1 = 0;
    } else {
     $9_1 = (1 << $10_1) - 1 & $7_1 >>> 32 - $10_1 | $5_1 << $10_1;
     $11_1 = $7_1 << $10_1;
    }
    $17_1 = $9_1 & -1048577;
   }
   $15_1 = $14_1 + $18_1 | 0;
   $14_1 = ($18_1 | 0) < 0 ^ ($14_1 | 0) > ($15_1 | 0) ? $15_1 >> 31 ^ -2147483648 : $15_1;
   if (($14_1 | 0) >= 2047) {
    wasm2js_scratch_store_f64(8988465674311579538646525.0e283);
    $7_1 = wasm2js_scratch_load_i32(1) | 0;
    $9_1 = wasm2js_scratch_load_i32(0) | 0;
    $12_1 = $7_1 & 2147483647;
    wasm2js_scratch_store_f64(+$16_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $7_1 = $5_1 & -2147483648 | $12_1;
    wasm2js_scratch_store_i32(0, $9_1 | $6_1);
    wasm2js_scratch_store_i32(1, $7_1 | 0);
    $16_1 = +wasm2js_scratch_load_f64();
    $16_1 = $16_1 + $16_1;
    break label$12;
   }
   $13_1 = 0;
   $12_1 = $12_1 & -2147483648;
   if (($14_1 | 0) <= 0) {
    $7_1 = $12_1 | $17_1 | 1048576;
    wasm2js_scratch_store_i32(0, $13_1 | $11_1);
    wasm2js_scratch_store_i32(1, $7_1 | 0);
    $22_1 = +wasm2js_scratch_load_f64();
    $7_1 = 0;
    $9_1 = (($14_1 | 0) > -1021 ? $14_1 : -1021) + 1022 | 0;
    $6_1 = 52;
    $10_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $5_1 = $9_1 << $10_1;
     $11_1 = 0;
    } else {
     $5_1 = (1 << $10_1) - 1 & $9_1 >>> 32 - $10_1 | $7_1 << $10_1;
     $11_1 = $9_1 << $10_1;
    }
    wasm2js_scratch_store_i32(0, $11_1 | 0);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $16_1 = $22_1 * +wasm2js_scratch_load_f64();
    break label$12;
   }
   $5_1 = 0;
   $7_1 = $14_1;
   $6_1 = 52;
   $10_1 = $6_1 & 31;
   if (($6_1 & 63) >>> 0 >= 32) {
    $9_1 = $7_1 << $10_1;
    $5_1 = 0;
   } else {
    $9_1 = (1 << $10_1) - 1 & $7_1 >>> 32 - $10_1 | $5_1 << $10_1;
    $5_1 = $7_1 << $10_1;
   }
   $7_1 = $9_1 | $12_1;
   $9_1 = $11_1 | ($5_1 | $13_1);
   $5_1 = $7_1 | $17_1;
   wasm2js_scratch_store_i32(0, $9_1 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $16_1 = +wasm2js_scratch_load_f64();
  }
  $19 = ($2_1 * $3_1 - $1_1 * $4_1) / $21_1;
  label$16 : {
   label$17 : {
    if ($19 == 0.0) {
     break label$17
    }
    wasm2js_scratch_store_f64(+$19);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $13_1 = wasm2js_scratch_load_i32(0) | 0;
    $9_1 = $13_1;
    $12_1 = $5_1;
    $7_1 = $9_1;
    $6_1 = 52;
    $10_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $5_1 = $5_1 >>> $10_1 | 0
    } else {
     $5_1 = ((1 << $10_1) - 1 & $5_1) << 32 - $10_1 | $7_1 >>> $10_1
    }
    $14_1 = $5_1 & 2047;
    if (($14_1 | 0) == 2047) {
     break label$17
    }
    $11_1 = $13_1;
    $17_1 = $12_1 & 1048575;
    if (!$14_1) {
     $6_1 = Math_clz32($17_1);
     $5_1 = ($6_1 | 0) == 32 ? Math_clz32($11_1) + 32 | 0 : $6_1;
     $14_1 = 12 - $5_1 | 0;
     $8_1 = 0;
     $6_1 = -11;
     $10_1 = $5_1 + $6_1 | 0;
     $6_1 = $10_1;
     $5_1 = $17_1;
     $8_1 = $11_1;
     $7_1 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $9_1 = $8_1 << $7_1;
      $11_1 = 0;
     } else {
      $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
      $11_1 = $8_1 << $7_1;
     }
     $17_1 = $9_1 & -1048577;
    }
    $15_1 = $14_1 + $18_1 | 0;
    $18_1 = ($18_1 | 0) < 0 ^ ($14_1 | 0) > ($15_1 | 0) ? $15_1 >> 31 ^ -2147483648 : $15_1;
    if (($18_1 | 0) >= 2047) {
     wasm2js_scratch_store_f64(8988465674311579538646525.0e283);
     $8_1 = wasm2js_scratch_load_i32(1) | 0;
     $9_1 = wasm2js_scratch_load_i32(0) | 0;
     $12_1 = $8_1 & 2147483647;
     wasm2js_scratch_store_f64(+$19);
     $5_1 = wasm2js_scratch_load_i32(1) | 0;
     $6_1 = wasm2js_scratch_load_i32(0) & 0;
     $8_1 = $5_1 & -2147483648 | $12_1;
     wasm2js_scratch_store_i32(0, $9_1 | $6_1);
     wasm2js_scratch_store_i32(1, $8_1 | 0);
     $3_1 = +wasm2js_scratch_load_f64();
     $19 = $3_1 + $3_1;
     break label$16;
    }
    $13_1 = 0;
    $12_1 = $12_1 & -2147483648;
    if (($18_1 | 0) <= 0) {
     $8_1 = $12_1 | $17_1 | 1048576;
     wasm2js_scratch_store_i32(0, $13_1 | $11_1);
     wasm2js_scratch_store_i32(1, $8_1 | 0);
     $22_1 = +wasm2js_scratch_load_f64();
     $8_1 = 0;
     $9_1 = (($18_1 | 0) > -1021 ? $18_1 : -1021) + 1022 | 0;
     $6_1 = 52;
     $7_1 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $5_1 = $9_1 << $7_1;
      $11_1 = 0;
     } else {
      $5_1 = (1 << $7_1) - 1 & $9_1 >>> 32 - $7_1 | $8_1 << $7_1;
      $11_1 = $9_1 << $7_1;
     }
     wasm2js_scratch_store_i32(0, $11_1 | 0);
     wasm2js_scratch_store_i32(1, $5_1 | 0);
     $19 = $22_1 * +wasm2js_scratch_load_f64();
     break label$17;
    }
    $5_1 = 0;
    $8_1 = $18_1;
    $6_1 = 52;
    $7_1 = $6_1 & 31;
    if (($6_1 & 63) >>> 0 >= 32) {
     $9_1 = $8_1 << $7_1;
     $5_1 = 0;
    } else {
     $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
     $5_1 = $8_1 << $7_1;
    }
    $8_1 = $9_1 | $12_1;
    $9_1 = $11_1 | ($5_1 | $13_1);
    $5_1 = $8_1 | $17_1;
    wasm2js_scratch_store_i32(0, $9_1 | 0);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $19 = +wasm2js_scratch_load_f64();
   }
   if ($16_1 == $16_1) {
    break label$16
   }
   if ($19 == $19) {
    break label$16
   }
   label$21 : {
    if ($21_1 != 0.0) {
     break label$21
    }
    if ($1_1 != $1_1 & $2_1 != $2_1) {
     break label$21
    }
    wasm2js_scratch_store_f64(infinity);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $12_1 = wasm2js_scratch_load_i32(0) | 0;
    $8_1 = $5_1 & 2147483647;
    wasm2js_scratch_store_f64(+$3_1);
    $9_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $5_1 = $9_1 & -2147483648 | $8_1;
    wasm2js_scratch_store_i32(0, $6_1 | $12_1);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $3_1 = +wasm2js_scratch_load_f64();
    $19 = $2_1 * $3_1;
    $16_1 = $1_1 * $3_1;
    break label$16;
   }
   label$23 : {
    $21_1 = Math_abs($1_1);
    $22_1 = Math_abs($2_1);
    if ($21_1 != infinity & $22_1 != infinity) {
     break label$23
    }
    wasm2js_scratch_store_f64(+$3_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $8_1 = wasm2js_scratch_load_i32(0) | 0;
    $6_1 = 1;
    $7_1 = $6_1;
    if (($7_1 & 63) >>> 0 >= 32) {
     $9_1 = $8_1 << $7_1;
     $5_1 = 0;
    } else {
     $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
     $5_1 = $8_1 << $7_1;
    }
    $8_1 = -2097153;
    if (($8_1 | 0) == ($9_1 | 0) & 0 | $8_1 >>> 0 < $9_1 >>> 0) {
     break label$23
    }
    wasm2js_scratch_store_f64(+$4_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) | 0;
    $8_1 = 1;
    $7_1 = $8_1;
    if (($7_1 & 63) >>> 0 >= 32) {
     $9_1 = $6_1 << $7_1;
     $5_1 = 0;
    } else {
     $9_1 = (1 << $7_1) - 1 & $6_1 >>> 32 - $7_1 | $5_1 << $7_1;
     $5_1 = $6_1 << $7_1;
    }
    $6_1 = -2097153;
    if (($6_1 | 0) == ($9_1 | 0) & 0 | $9_1 >>> 0 > $6_1 >>> 0) {
     break label$23
    }
    wasm2js_scratch_store_f64(+($22_1 != infinity ? 0.0 : 1.0));
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $12_1 = wasm2js_scratch_load_i32(0) | 0;
    $8_1 = $5_1 & 2147483647;
    wasm2js_scratch_store_f64(+$2_1);
    $9_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $5_1 = $9_1 & -2147483648 | $8_1;
    wasm2js_scratch_store_i32(0, $6_1 | $12_1);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $16_1 = +wasm2js_scratch_load_f64();
    $2_1 = $16_1 * $3_1;
    wasm2js_scratch_store_f64(+($21_1 != infinity ? 0.0 : 1.0));
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $12_1 = wasm2js_scratch_load_i32(0) | 0;
    $8_1 = $5_1 & 2147483647;
    wasm2js_scratch_store_f64(+$1_1);
    $9_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $5_1 = $9_1 & -2147483648 | $8_1;
    wasm2js_scratch_store_i32(0, $6_1 | $12_1);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $1_1 = +wasm2js_scratch_load_f64();
    $19 = ($2_1 + $1_1 * -$4_1) * infinity;
    $16_1 = ($1_1 * $3_1 + $16_1 * $4_1) * infinity;
    break label$16;
   }
   wasm2js_scratch_store_f64(+$2_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $8_1 = wasm2js_scratch_load_i32(0) | 0;
   $6_1 = 1;
   $7_1 = $6_1;
   if (($7_1 & 63) >>> 0 >= 32) {
    $9_1 = $8_1 << $7_1;
    $5_1 = 0;
   } else {
    $9_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $5_1 << $7_1;
    $5_1 = $8_1 << $7_1;
   }
   $8_1 = -2097153;
   if (($8_1 | 0) == ($9_1 | 0) & 0 | $8_1 >>> 0 < $9_1 >>> 0) {
    break label$16
   }
   wasm2js_scratch_store_f64(+$1_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $6_1 = wasm2js_scratch_load_i32(0) | 0;
   $8_1 = 1;
   $7_1 = $8_1;
   if (($7_1 & 63) >>> 0 >= 32) {
    $9_1 = $6_1 << $7_1;
    $5_1 = 0;
   } else {
    $9_1 = (1 << $7_1) - 1 & $6_1 >>> 32 - $7_1 | $5_1 << $7_1;
    $5_1 = $6_1 << $7_1;
   }
   $6_1 = -2097153;
   if (($6_1 | 0) == ($9_1 | 0) & 0 | $9_1 >>> 0 > $6_1 >>> 0) {
    break label$16
   }
   if ($20 != infinity) {
    break label$16
   }
   wasm2js_scratch_store_f64(+(Math_abs($3_1) == infinity ? 1.0 : 0.0));
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $12_1 = wasm2js_scratch_load_i32(0) | 0;
   $8_1 = $5_1 & 2147483647;
   wasm2js_scratch_store_f64(+$3_1);
   $9_1 = wasm2js_scratch_load_i32(1) | 0;
   $6_1 = wasm2js_scratch_load_i32(0) & 0;
   $5_1 = $9_1 & -2147483648 | $8_1;
   wasm2js_scratch_store_i32(0, $6_1 | $12_1);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $3_1 = +wasm2js_scratch_load_f64();
   $16_1 = $2_1 * $3_1;
   wasm2js_scratch_store_f64(+(Math_abs($4_1) == infinity ? 1.0 : 0.0));
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $12_1 = wasm2js_scratch_load_i32(0) | 0;
   $8_1 = $5_1 & 2147483647;
   wasm2js_scratch_store_f64(+$4_1);
   $9_1 = wasm2js_scratch_load_i32(1) | 0;
   $6_1 = wasm2js_scratch_load_i32(0) & 0;
   $5_1 = $9_1 & -2147483648 | $8_1;
   wasm2js_scratch_store_i32(0, $6_1 | $12_1);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $4_1 = +wasm2js_scratch_load_f64();
   $19 = ($16_1 - $1_1 * $4_1) * 0.0;
   $16_1 = ($1_1 * $3_1 + $2_1 * $4_1) * 0.0;
  }
  HEAPF64[$0_1 + 8 >> 3] = $19;
  HEAPF64[$0_1 >> 3] = $16_1;
 }

 function $2($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  label$1 : {
   if (($1_1 | 0) == ($2_1 | 0)) {
    break label$1
   }
   while (1) {
    label$3 : {
     label$4 : {
      label$5 : {
       $3_1 = $2_1 - $0_1 >> 3;
       switch ($3_1 | 0) {
       case 0:
       case 1:
        break label$1;
       case 3:
        break label$4;
       case 2:
        break label$5;
       default:
        break label$3;
       };
      }
      $3_1 = $2_1 - 8 | 0;
      $4_1 = HEAPF64[$3_1 >> 3];
      $6_1 = HEAPF64[$0_1 >> 3];
      if (!($4_1 > $6_1)) {
       break label$1
      }
      HEAPF64[$0_1 >> 3] = $4_1;
      HEAPF64[$3_1 >> 3] = $6_1;
      return;
     }
     $6_1 = HEAPF64[$0_1 + 8 >> 3];
     $3_1 = $2_1 - 8 | 0;
     $4_1 = HEAPF64[$3_1 >> 3];
     $5_1 = $6_1 > $4_1;
     HEAPF64[$3_1 >> 3] = $5_1 ? $4_1 : $6_1;
     HEAPF64[$0_1 + 8 >> 3] = $5_1 ? $6_1 : $4_1;
     $6_1 = HEAPF64[$3_1 >> 3];
     $4_1 = HEAPF64[$0_1 >> 3];
     $5_1 = $6_1 > $4_1;
     HEAPF64[$3_1 >> 3] = $5_1 ? $4_1 : $6_1;
     $4_1 = $5_1 ? $6_1 : $4_1;
     $8_1 = HEAPF64[$0_1 + 8 >> 3];
     $3_1 = $4_1 > $8_1;
     HEAPF64[$0_1 + 8 >> 3] = $3_1 ? $8_1 : $4_1;
     HEAPF64[$0_1 >> 3] = $3_1 ? HEAPF64[$0_1 >> 3] : $8_1;
     return;
    }
    if (($3_1 | 0) <= 7) {
     $10_1 = $2_1 - 8 | 0;
     if (($10_1 | 0) == ($0_1 | 0)) {
      break label$1
     }
     while (1) {
      $9_1 = $0_1;
      $0_1 = $0_1 + 8 | 0;
      label$8 : {
       if (($2_1 | 0) == ($9_1 | 0)) {
        break label$8
       }
       if (($0_1 | 0) == ($2_1 | 0)) {
        break label$8
       }
       $8_1 = HEAPF64[$9_1 >> 3];
       $4_1 = $8_1;
       $3_1 = $0_1;
       $5_1 = $9_1;
       while (1) {
        $6_1 = HEAPF64[$3_1 >> 3];
        $7_1 = $4_1 < $6_1;
        $4_1 = $7_1 ? $6_1 : $4_1;
        $5_1 = $7_1 ? $3_1 : $5_1;
        $3_1 = $3_1 + 8 | 0;
        if (($2_1 | 0) != ($3_1 | 0)) {
         continue
        }
        break;
       };
       if (($5_1 | 0) == ($9_1 | 0)) {
        break label$8
       }
       HEAPF64[$9_1 >> 3] = HEAPF64[$5_1 >> 3];
       HEAPF64[$5_1 >> 3] = $8_1;
      }
      if (($0_1 | 0) != ($10_1 | 0)) {
       continue
      }
      break;
     };
     break label$1;
    }
    $9_1 = ($3_1 << 2 & -8) + $0_1 | 0;
    $6_1 = HEAPF64[$9_1 >> 3];
    $5_1 = $2_1 - 8 | 0;
    $4_1 = HEAPF64[$5_1 >> 3];
    $3_1 = $6_1 > $4_1;
    HEAPF64[$5_1 >> 3] = $3_1 ? $4_1 : $6_1;
    HEAPF64[$9_1 >> 3] = $3_1 ? $6_1 : $4_1;
    $6_1 = HEAPF64[$5_1 >> 3];
    $4_1 = HEAPF64[$0_1 >> 3];
    $7_1 = $6_1 > $4_1;
    HEAPF64[$5_1 >> 3] = $7_1 ? $4_1 : $6_1;
    $4_1 = $7_1 ? $6_1 : $4_1;
    $8_1 = HEAPF64[$9_1 >> 3];
    $10_1 = $4_1 > $8_1;
    HEAPF64[$0_1 >> 3] = $10_1 ? HEAPF64[$0_1 >> 3] : $8_1;
    $4_1 = $10_1 ? HEAPF64[$9_1 >> 3] : $4_1;
    HEAPF64[$9_1 >> 3] = $4_1;
    $10_1 = $7_1 ^ 1 | $10_1 ^ 1 | $3_1 ^ 1;
    label$10 : {
     label$11 : {
      label$12 : {
       label$13 : {
        label$14 : {
         $8_1 = HEAPF64[$0_1 >> 3];
         label$15 : {
          if ($8_1 > $4_1) {
           $3_1 = $5_1;
           break label$15;
          }
          $7_1 = $2_1 - 16 | 0;
          while (1) {
           $3_1 = $7_1;
           if (($0_1 | 0) == ($3_1 | 0)) {
            break label$14
           }
           $7_1 = $3_1 - 8 | 0;
           $6_1 = HEAPF64[$3_1 >> 3];
           if (!($4_1 < $6_1)) {
            continue
           }
           break;
          };
          HEAPF64[$0_1 >> 3] = $6_1;
          HEAPF64[$3_1 >> 3] = $8_1;
          $10_1 = $10_1 ? 2 : 1;
         }
         $11_1 = $0_1 + 8 | 0;
         if ($3_1 >>> 0 > $11_1 >>> 0) {
          break label$13
         }
         $5_1 = $11_1;
         break label$11;
        }
        $7_1 = $0_1 + 8 | 0;
        $6_1 = HEAPF64[$5_1 >> 3];
        if ($6_1 < $8_1) {
         break label$12
        }
        if (($5_1 | 0) == ($7_1 | 0)) {
         break label$1
        }
        while (1) {
         $4_1 = HEAPF64[$7_1 >> 3];
         if ($8_1 > $4_1) {
          HEAPF64[$7_1 >> 3] = $6_1;
          HEAPF64[$5_1 >> 3] = $4_1;
          $7_1 = $7_1 + 8 | 0;
          break label$12;
         }
         $7_1 = $7_1 + 8 | 0;
         if (($5_1 | 0) != ($7_1 | 0)) {
          continue
         }
         break;
        };
        break label$1;
       }
       $7_1 = $11_1;
       while (1) {
        $4_1 = HEAPF64[$9_1 >> 3];
        while (1) {
         $5_1 = $7_1;
         $7_1 = $5_1 + 8 | 0;
         $6_1 = HEAPF64[$5_1 >> 3];
         if ($4_1 < $6_1) {
          continue
         }
         break;
        };
        while (1) {
         $3_1 = $3_1 - 8 | 0;
         $8_1 = HEAPF64[$3_1 >> 3];
         if (!($4_1 < $8_1)) {
          continue
         }
         break;
        };
        if ($3_1 >>> 0 <= $5_1 >>> 0) {
         break label$11
        }
        HEAPF64[$5_1 >> 3] = $8_1;
        HEAPF64[$3_1 >> 3] = $6_1;
        $9_1 = ($5_1 | 0) == ($9_1 | 0) ? $3_1 : $9_1;
        $10_1 = $10_1 + 1 | 0;
        continue;
       };
      }
      if (($5_1 | 0) == ($7_1 | 0)) {
       break label$1
      }
      while (1) {
       $4_1 = HEAPF64[$0_1 >> 3];
       while (1) {
        $3_1 = $7_1;
        $7_1 = $3_1 + 8 | 0;
        $6_1 = HEAPF64[$3_1 >> 3];
        if (!($6_1 < $4_1)) {
         continue
        }
        break;
       };
       while (1) {
        $5_1 = $5_1 - 8 | 0;
        $8_1 = HEAPF64[$5_1 >> 3];
        if ($8_1 < $4_1) {
         continue
        }
        break;
       };
       if ($3_1 >>> 0 < $5_1 >>> 0) {
        HEAPF64[$3_1 >> 3] = $8_1;
        HEAPF64[$5_1 >> 3] = $6_1;
        continue;
       }
       break;
      };
      $0_1 = $3_1;
      if ($1_1 >>> 0 >= $3_1 >>> 0) {
       break label$10
      }
      break label$1;
     }
     label$27 : {
      if (($5_1 | 0) == ($9_1 | 0)) {
       break label$27
      }
      $4_1 = HEAPF64[$9_1 >> 3];
      $6_1 = HEAPF64[$5_1 >> 3];
      if (!($4_1 > $6_1)) {
       break label$27
      }
      HEAPF64[$5_1 >> 3] = $4_1;
      HEAPF64[$9_1 >> 3] = $6_1;
      $10_1 = $10_1 + 1 | 0;
     }
     if (($1_1 | 0) == ($5_1 | 0)) {
      break label$1
     }
     label$28 : {
      if ($10_1) {
       break label$28
      }
      if ($1_1 >>> 0 >= $5_1 >>> 0) {
       $3_1 = $5_1 + 8 | 0;
       while (1) {
        if (($2_1 | 0) == ($3_1 | 0)) {
         break label$1
        }
        $7_1 = $3_1 - 8 | 0;
        $4_1 = HEAPF64[$3_1 >> 3];
        $3_1 = $3_1 + 8 | 0;
        if (!(HEAPF64[$7_1 >> 3] < $4_1)) {
         continue
        }
        break;
       };
       break label$28;
      }
      while (1) {
       if (($5_1 | 0) == ($11_1 | 0)) {
        break label$1
       }
       $3_1 = $11_1 - 8 | 0;
       $4_1 = HEAPF64[$11_1 >> 3];
       $11_1 = $11_1 + 8 | 0;
       if (!(HEAPF64[$3_1 >> 3] < $4_1)) {
        continue
       }
       break;
      };
     }
     $3_1 = $1_1 >>> 0 < $5_1 >>> 0;
     $0_1 = $3_1 ? $0_1 : $5_1 + 8 | 0;
     $2_1 = $3_1 ? $5_1 : $2_1;
    }
    if (($1_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
 }

 function $3($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1, $12_1, $13_1) {
  var $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18_1 = 0.0, $19 = 0.0, $20 = 0.0, $21_1 = 0.0, $22_1 = 0.0, $23 = 0.0;
  $20 = $0_1 / $7_1 - $11_1;
  $18_1 = $13_1 / 47.7 * .0795775 * ($20 * $20);
  $21_1 = $1_1 + $2_1;
  $17_1 = $0_1 - $21_1;
  $14_1 = $18_1 * $2_1 * $17_1 / ($2_1 + $17_1);
  $18_1 = $18_1 * $1_1 * $17_1 / ($1_1 + $17_1);
  label$1 : {
   if ($18_1 < 5.76) {
    $16_1 = $18_1 * -1.27 + (Math_sqrt($18_1) * 9.11 + 6.02);
    break label$1;
   }
   $16_1 = $4($18_1) * 10.0 + 12.953;
  }
  $22_1 = $16_1;
  if ($14_1 < 5.76) {
   $14_1 = $14_1 * -1.27 + (Math_sqrt($14_1) * 9.11 + 6.02)
  } else {
   $14_1 = $4($14_1) * 10.0 + 12.953
  }
  $23 = $14_1;
  $14_1 = $5(8493333.333333332 / ($2_1 * $2_1 * .5 / $4_1), .3333333333333333);
  $18_1 = $5($13_1, -.3333333333333333);
  $6_1 = $6($5_1, $6_1);
  $2_1 = $2_1 / 1.0e3;
  $5_1 = $5($13_1, .3333333333333333);
  $16_1 = $18_1 * ($14_1 * .017778) / $6_1;
  $2_1 = $2_1 * ($5_1 * ((1.607 - $16_1) * ($14_1 * $14_1)));
  $15_1 = $1_1 / 1.0e3;
  $1_1 = $5(8493333.333333332 / ($1_1 * $1_1 * .5 / $3_1), .3333333333333333);
  $14_1 = $18_1 * ($1_1 * .017778) / $6_1;
  $1_1 = $15_1 * ($5_1 * ((1.607 - $14_1) * ($1_1 * $1_1)));
  label$5 : {
   if ($1_1 < 200.0) {
    $15_1 = $7($14_1);
    label$7 : {
     if (!($14_1 < 1.0e-05)) {
      $15_1 = -$15_1;
      if (!($1_1 * $5($15_1, 3.0) > 5495.0)) {
       break label$7
      }
     }
     $14_1 = -117.0;
     if (!($1_1 > 1.0)) {
      break label$5
     }
     $14_1 = $7($1_1) * 17.372 + -117.0;
     break label$5;
    }
    $14_1 = $15_1 * -8.686 + $1_1 * $1_1 * .000025 / $14_1 + -15.0;
    break label$5;
   }
   $14_1 = $1_1 * .05751;
   $15_1 = $7($1_1);
   $14_1 = $14_1 + $15_1 * -4.343;
   if (!($1_1 < 2.0e3)) {
    break label$5
   }
   $19 = $1_1 * .0134 * $8($1_1 * -.005);
   $14_1 = (1.0 - $19) * $14_1 + ($15_1 * 17.372 + -117.0) * $19;
  }
  label$9 : {
   if ($2_1 < 200.0) {
    $15_1 = $7($16_1);
    label$11 : {
     if (!($16_1 < 1.0e-05)) {
      $15_1 = -$15_1;
      if (!($2_1 * $5($15_1, 3.0) > 5495.0)) {
       break label$11
      }
     }
     $16_1 = -117.0;
     if (!($2_1 > 1.0)) {
      break label$9
     }
     $16_1 = $7($2_1) * 17.372 + -117.0;
     break label$9;
    }
    $16_1 = $15_1 * -8.686 + $2_1 * $2_1 * .000025 / $16_1 + -15.0;
    break label$9;
   }
   $16_1 = $2_1 * .05751;
   $15_1 = $7($2_1);
   $16_1 = $16_1 + $15_1 * -4.343;
   if (!($2_1 < 2.0e3)) {
    break label$9
   }
   $19 = $2_1 * .0134 * $8($2_1 * -.005);
   $16_1 = (1.0 - $19) * $16_1 + ($15_1 * 17.372 + -117.0) * $19;
  }
  $15_1 = $8($0_1 / -5.0e4);
  $19 = $17_1 / $20;
  $17_1 = $5(8493333.333333332 / $19, .3333333333333333);
  $2_1 = $2_1 + ($5_1 * (($18_1 * ($17_1 * -.017778) / $6_1 + 1.607) * ($17_1 * $17_1)) * ($20 * $19 / 1.0e3) + $1_1);
  $1_1 = $4($2_1);
  $5_1 = $13_1 * ($9_1 * 1.0e-05 * $10_1);
  $17_1 = $8_1 * ($8($12_1 / -5.0e4) * -.8 + 1.0);
  $17_1 = $4($5_1 * ($17_1 * .78 * $8($5($17_1, .25) * -.5)) + 1.0) * 5.0;
  $13_1 = $13_1 * ($8_1 * ($15_1 * -.8 + 1.0)) / 47.7;
  $5_1 = $13_1 < 6283.2 ? $13_1 : 6283.2;
  $13_1 = $9_1 * $10_1;
  $13_1 = 25.1 / (Math_sqrt($5_1 * (Math_sqrt(($3_1 * $4_1 - $13_1) / ($13_1 + 10.0) + 1.0) + ($21_1 - $11_1 * $7_1) / $0_1)) + 25.1);
  return ($17_1 > 15.0 ? 15.0 : $17_1) + ($13_1 * ($2_1 * .05751 + $1_1 * -10.0 - $14_1 - $16_1 + -20.0) + ($22_1 + $23) * (1.0 - $13_1));
 }

 function $4($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $1_1 = wasm2js_scratch_load_i32(1) | 0;
  label$1 : {
   label$2 : {
    label$3 : {
     $6_1 = wasm2js_scratch_load_i32(0) | 0;
     $2_1 = $1_1;
     $4_1 = 1048575;
     if (!($6_1 >>> 0 > 4294967295 & ($1_1 | 0) >= ($4_1 | 0) | ($4_1 | 0) < ($1_1 | 0))) {
      if ($0_1 == 0.0) {
       return -infinity
      }
      $1_1 = -1;
      $3_1 = $2_1;
      if (($1_1 | 0) <= ($3_1 | 0) & 0 | ($3_1 | 0) > ($1_1 | 0)) {
       break label$3
      }
      return ($0_1 - $0_1) / 0.0;
     }
     $3_1 = 2146435071;
     if (($2_1 | 0) == ($3_1 | 0) & 0 | $3_1 >>> 0 < $2_1 >>> 0) {
      break label$1
     }
     $10_1 = -1023;
     $4_1 = $2_1;
     $1_1 = $6_1;
     $3_1 = 32;
     $2_1 = $3_1 & 31;
     if (($3_1 & 63) >>> 0 >= 32) {
      $3_1 = 0;
      $1_1 = $4_1 >>> $2_1 | 0;
     } else {
      $3_1 = $4_1 >>> $2_1 | 0;
      $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1;
     }
     if (!(($1_1 | 0) == 1072693248 & !$3_1)) {
      break label$2
     }
     $1_1 = 1072693248;
     if ($6_1) {
      break label$2
     }
     return 0.0;
    }
    wasm2js_scratch_store_f64(+($0_1 * 18014398509481984.0));
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $6_1;
    $10_1 = -1077;
    $1_1 = 32;
    $2_1 = $1_1 & 31;
    if (($1_1 & 63) >>> 0 >= 32) {
     $1_1 = $4_1 >>> $2_1 | 0
    } else {
     $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $3_1 >>> $2_1
    }
   }
   $4_1 = $1_1;
   $4_1 = $4_1 + 614242 | 0;
   $11_1 = +(($4_1 >>> 20 | 0) + $10_1 | 0);
   $5_1 = $11_1 * .30102999566361177;
   $3_1 = 0;
   $4_1 = ($4_1 & 1048575) + 1072079006 | 0;
   $1_1 = 32;
   $2_1 = $1_1 & 31;
   if (($1_1 & 63) >>> 0 >= 32) {
    $3_1 = $4_1 << $2_1;
    $1_1 = 0;
   } else {
    $3_1 = (1 << $2_1) - 1 & $4_1 >>> 32 - $2_1 | $3_1 << $2_1;
    $1_1 = $4_1 << $2_1;
   }
   wasm2js_scratch_store_i32(0, $1_1 | $6_1);
   wasm2js_scratch_store_i32(1, $3_1 | 0);
   $0_1 = +wasm2js_scratch_load_f64() + -1.0;
   $8_1 = $0_1 * ($0_1 * .5);
   wasm2js_scratch_store_f64(+($0_1 - $8_1));
   $3_1 = wasm2js_scratch_load_i32(1) | 0;
   $2_1 = wasm2js_scratch_load_i32(0) & 0;
   wasm2js_scratch_store_i32(0, $2_1 | 0);
   wasm2js_scratch_store_i32(1, $3_1 | 0);
   $9_1 = +wasm2js_scratch_load_f64();
   $7_1 = $9_1 * .4342944818781689;
   $12_1 = $5_1 + $7_1;
   $13_1 = $7_1 + ($5_1 - $12_1);
   $5_1 = $0_1 / ($0_1 + 2.0);
   $14_1 = $5_1;
   $7_1 = $5_1 * $5_1;
   $5_1 = $7_1 * $7_1;
   $0_1 = $14_1 * ($8_1 + ($5_1 * ($5_1 * ($5_1 * .15313837699209373 + .22222198432149784) + .3999999999940942) + $7_1 * ($5_1 * ($5_1 * ($5_1 * .14798198605116586 + .1818357216161805) + .2857142874366239) + .6666666666666735))) + ($0_1 - $9_1 - $8_1);
   $0_1 = $12_1 + ($13_1 + ($0_1 * .4342944818781689 + ($11_1 * 3.694239077158931e-13 + ($0_1 + $9_1) * 2.5082946711645275e-11)));
  }
  return $0_1;
 }

 function $5($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0, $18_1 = 0.0, $19 = 0.0, $20 = 0.0, $21_1 = 0.0, $22_1 = 0.0;
  wasm2js_scratch_store_f64(+$1_1);
  $10_1 = wasm2js_scratch_load_i32(1) | 0;
  $11_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = $10_1;
  $17_1 = $5_1 >>> 20 & 2047;
  $14_1 = $17_1 - 1086 | 0;
  wasm2js_scratch_store_f64(+$0_1);
  $6_1 = wasm2js_scratch_load_i32(1) | 0;
  $3_1 = wasm2js_scratch_load_i32(0) | 0;
  $4_1 = $6_1;
  $9_1 = $4_1 >>> 20 | 0;
  label$1 : {
   label$2 : {
    if ($14_1 >>> 0 > 4294967167 & $9_1 - 2047 >>> 0 >= 4294965250) {
     break label$2
    }
    $10_1 = $5_1 << 1 | $11_1 >>> 31;
    $6_1 = $11_1 << 1;
    $8_1 = $6_1 - 1 | 0;
    $12_1 = $10_1;
    $7_1 = $12_1 - 1 | 0;
    $7_1 = ($8_1 | 0) != -1 ? $7_1 + 1 | 0 : $7_1;
    if (!(($7_1 | 0) == -2097153 & ($8_1 | 0) != -1 | $7_1 >>> 0 < 4292870143)) {
     $2_1 = 1.0;
     if (!$3_1 & ($4_1 | 0) == 1072693248) {
      break label$1
     }
     if (!($6_1 | $12_1)) {
      break label$1
     }
     $10_1 = $4_1 << 1 | $3_1 >>> 31;
     $3_1 = $3_1 << 1;
     $4_1 = $10_1;
     if (!(!(($4_1 | 0) == -2097152 & ($3_1 | 0) != 0 | $4_1 >>> 0 > 4292870144) & (!$6_1 & ($12_1 | 0) == -2097152 | $12_1 >>> 0 < 4292870144))) {
      return $0_1 + $1_1
     }
     if (!$3_1 & ($4_1 | 0) == 2145386496) {
      break label$1
     }
     return ($5_1 | 0) < 0 ^ $4_1 >>> 0 < 2145386496 ? 0.0 : $1_1 * $1_1;
    }
    $10_1 = $4_1 << 1 | $3_1 >>> 31;
    $6_1 = $3_1 << 1;
    $8_1 = $10_1 - 1 | 0;
    $6_1 = $6_1 - 1 | 0;
    $8_1 = ($6_1 | 0) != -1 ? $8_1 + 1 | 0 : $8_1;
    if (!(($8_1 | 0) == -2097153 & ($6_1 | 0) != -1 | $8_1 >>> 0 < 4292870143)) {
     $2_1 = $0_1 * $0_1;
     if (($4_1 | 0) < 0) {
      $2_1 = ($25($11_1, $5_1) | 0) == 1 ? -$2_1 : $2_1
     }
     if (($5_1 | 0) >= 0) {
      break label$1
     }
     return 1.0 / $2_1;
    }
    $12_1 = 0;
    if (($4_1 | 0) < 0) {
     $12_1 = $25($11_1, $5_1);
     if (!$12_1) {
      $0_1 = $0_1 - $0_1;
      return $0_1 / $0_1;
     }
     $12_1 = ($12_1 | 0) == 1 ? 262144 : 0;
     $9_1 = $9_1 & 2047;
     wasm2js_scratch_store_f64(+$0_1);
     $8_1 = wasm2js_scratch_load_i32(1) | 0;
     $3_1 = wasm2js_scratch_load_i32(0) | 0;
     $4_1 = $8_1 & 2147483647;
    }
    if ($14_1 >>> 0 <= 4294967167) {
     $2_1 = 1.0;
     if (!$3_1 & ($4_1 | 0) == 1072693248) {
      break label$1
     }
     if ($17_1 >>> 0 < 958) {
      break label$1
     }
     return (($4_1 | 0) == 1072693248 & ($3_1 | 0) != 0 | $4_1 >>> 0 > 1072693248) ^ ($5_1 | 0) < 0 ? infinity : 0.0;
    }
    if ($9_1) {
     break label$2
    }
    wasm2js_scratch_store_f64(+($0_1 * 4503599627370496.0));
    $10_1 = wasm2js_scratch_load_i32(1) | 0;
    $3_1 = wasm2js_scratch_load_i32(0) | 0;
    $4_1 = ($10_1 & 2147483647) - 54525952 | 0;
   }
   wasm2js_scratch_store_i32(0, $11_1 & -134217728);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $18_1 = +wasm2js_scratch_load_f64();
   $7_1 = $4_1 - 1072076117 | 0;
   $5_1 = $3_1 >>> 0 < 0 ? $7_1 + 1 | 0 : $7_1;
   $10_1 = $5_1 & -1048576;
   $7_1 = $3_1;
   $8_1 = 0;
   $3_1 = $3_1 - $8_1 | 0;
   $6_1 = $4_1 - (($7_1 >>> 0 < $8_1 >>> 0) + $10_1 | 0) | 0;
   $4_1 = $6_1;
   $10_1 = $3_1 - -2147483648 | 0;
   $6_1 = $10_1 >>> 0 < 2147483648 ? $4_1 + 1 | 0 : $4_1;
   wasm2js_scratch_store_i32(0, 0);
   wasm2js_scratch_store_i32(1, $6_1 | 0);
   $2_1 = +wasm2js_scratch_load_f64();
   $14_1 = ($5_1 >>> 13 & 127) << 5;
   $16_1 = HEAPF64[$14_1 + 76264 >> 3];
   $0_1 = $2_1 * $16_1 + -1.0;
   $15_1 = $0_1 * -.5;
   $13_1 = $0_1 * $15_1;
   $19 = +($5_1 >> 20 >>> 0) + +($5_1 >> 31) * 4294967296.0;
   $20 = $19 * .6931471805598903 + HEAPF64[$14_1 + 76280 >> 3];
   wasm2js_scratch_store_i32(0, $3_1 | 0);
   wasm2js_scratch_store_i32(1, $4_1 | 0);
   $21_1 = $16_1 * (+wasm2js_scratch_load_f64() - $2_1);
   $0_1 = $0_1 + $21_1;
   $2_1 = $20 + $0_1;
   $16_1 = $13_1 + $2_1;
   $22_1 = $13_1 + ($2_1 - $16_1);
   $13_1 = $0_1 * -.5;
   $15_1 = $22_1 + ($21_1 * ($15_1 + $13_1) + ($19 * 5.497923018708371e-14 + HEAPF64[$14_1 + 76288 >> 3] + ($0_1 + ($20 - $2_1))));
   $2_1 = $0_1 * $13_1;
   $13_1 = $15_1 + $0_1 * $2_1 * ($2_1 * ($2_1 * ($0_1 * 1.0000415263675542 + -1.142909628459501) + ($0_1 * -.6666666663487739 + .7999999995323976)) + ($0_1 * .5000000000000007 + -.6666666666666679));
   $0_1 = $16_1 + $13_1;
   wasm2js_scratch_store_f64(+$0_1);
   $9_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_store_i32(0, wasm2js_scratch_load_i32(0) & -134217728);
   wasm2js_scratch_store_i32(1, $9_1 | 0);
   $2_1 = +wasm2js_scratch_load_f64();
   $15_1 = $18_1 * $2_1;
   wasm2js_scratch_store_f64(+$15_1);
   $6_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_load_i32(0) | 0;
   label$12 : {
    $4_1 = $6_1;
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
   $1_1 = ($1_1 - $18_1) * $2_1 + $1_1 * ($13_1 + ($16_1 - $0_1) + ($0_1 - $2_1));
   $2_1 = $15_1 * 184.6649652337873 + 6755399441055744.0;
   $0_1 = $2_1 + -6755399441055744.0;
   $0_1 = $1_1 + ($0_1 * -1.2864023111638346e-14 + ($0_1 * -.005415212348111709 + $15_1));
   $1_1 = $0_1 * $0_1;
   $13_1 = $1_1 * $1_1 * ($0_1 * .008333335853059549 + .0416666808410674);
   wasm2js_scratch_store_f64(+$2_1);
   wasm2js_scratch_load_i32(1) | 0;
   $1_1 = $1_1 * ($0_1 * .16666666666665886 + .49999999999996786);
   $3_1 = wasm2js_scratch_load_i32(0) | 0;
   $9_1 = $3_1 << 4 & 2032;
   $0_1 = $13_1 + ($1_1 + (HEAPF64[$9_1 + 74144 >> 3] + $0_1));
   $8_1 = $9_1;
   $11_1 = HEAP32[$8_1 + 74152 >> 2];
   $5_1 = HEAP32[$8_1 + 74156 >> 2];
   $7_1 = $3_1 + $12_1 | 0;
   $7_1 = $5_1 + ($7_1 << 13) | 0;
   $9_1 = 0;
   $6_1 = $11_1 + $9_1 | 0;
   $7_1 = $6_1 >>> 0 < $9_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
   $11_1 = $6_1;
   $5_1 = $7_1;
   if (!$14_1) {
    __inlined_func$26 : {
     if (!($3_1 & -2147483648)) {
      $5_1 = $5_1 - 1058013184 | 0;
      wasm2js_scratch_store_i32(0, $11_1 | 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $1_1 = +wasm2js_scratch_load_f64();
      $0_1 = ($1_1 * $0_1 + $1_1) * 5486124068793688683255936.0e279;
      break __inlined_func$26;
     }
     $5_1 = $5_1 + 1071644672 | 0;
     wasm2js_scratch_store_i32(0, $11_1 | 0);
     wasm2js_scratch_store_i32(1, $5_1 | 0);
     $1_1 = +wasm2js_scratch_load_f64();
     $15_1 = $1_1 * $0_1;
     $0_1 = $15_1 + $1_1;
     if (Math_abs($0_1) < 1.0) {
      $11_1 = $5_1 & -2147483648;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $11_1 | 0);
      $16_1 = +wasm2js_scratch_load_f64();
      $2_1 = $0_1 < 0.0 ? -1.0 : 1.0;
      $13_1 = $0_1 + $2_1;
      $0_1 = $13_1 + ($15_1 + ($1_1 - $0_1) + ($0_1 + ($2_1 - $13_1))) - $2_1;
      $0_1 = $0_1 == 0.0 ? $16_1 : $0_1;
     }
     $0_1 = $0_1 * 2.2250738585072014e-308;
    }
    return $0_1;
   }
   wasm2js_scratch_store_i32(0, $11_1 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | 0);
   $1_1 = +wasm2js_scratch_load_f64();
   $2_1 = $1_1 * $0_1 + $1_1;
  }
  return $2_1;
 }

 function $6($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0;
  $1_1 = Math_abs($1_1);
  $0_1 = Math_abs($0_1);
  wasm2js_scratch_store_f64(+$0_1);
  $3_1 = wasm2js_scratch_load_i32(1) | 0;
  $8_1 = wasm2js_scratch_load_i32(0) | 0;
  $10_1 = $3_1;
  wasm2js_scratch_store_f64(+$1_1);
  $3_1 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $2_1 = $3_1;
  $3_1 = $10_1;
  $11_1 = ($2_1 | 0) == ($3_1 | 0) & $4_1 >>> 0 > $8_1 >>> 0 | $3_1 >>> 0 < $2_1 >>> 0;
  $5_1 = $11_1 ? $0_1 : $1_1;
  wasm2js_scratch_store_f64(+$5_1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $3_1 = $4_1;
  $10_1 = $2_1;
  $4_1 = $3_1;
  $8_1 = 52;
  $7_1 = $8_1 & 31;
  if (($8_1 & 63) >>> 0 >= 32) {
   $3_1 = 0;
   $2_1 = $2_1 >>> $7_1 | 0;
  } else {
   $3_1 = $2_1 >>> $7_1 | 0;
   $2_1 = ((1 << $7_1) - 1 & $2_1) << 32 - $7_1 | $4_1 >>> $7_1;
  }
  $14_1 = $2_1;
  if (!(($14_1 | 0) == 2047 & !$3_1)) {
   $6_1 = $11_1 ? $1_1 : $0_1;
   if (!($10_1 | $4_1)) {
    return $6_1
   }
   wasm2js_scratch_store_f64(+$6_1);
   $2_1 = wasm2js_scratch_load_i32(1) | 0;
   $11_1 = wasm2js_scratch_load_i32(0) | 0;
   $8_1 = $11_1;
   $4_1 = 52;
   $7_1 = $4_1 & 31;
   if (($4_1 & 63) >>> 0 >= 32) {
    $3_1 = 0;
    $4_1 = $2_1 >>> $7_1 | 0;
   } else {
    $3_1 = $2_1 >>> $7_1 | 0;
    $4_1 = ((1 << $7_1) - 1 & $2_1) << 32 - $7_1 | $8_1 >>> $7_1;
   }
   if (!(($4_1 | 0) != 2047 | ($3_1 | 0) != 0)) {
    return $6_1
   }
   if (($4_1 - $14_1 | 0) >= 65) {
    return $0_1 + $1_1
   }
   $3_1 = 1608515584;
   label$5 : {
    if (!(($2_1 | 0) == ($3_1 | 0) & 0 | $3_1 >>> 0 > $2_1 >>> 0)) {
     $5_1 = $5_1 * 1.90109156629516e-211;
     $6_1 = $6_1 * 1.90109156629516e-211;
     $9_1 = 5260135901548373507240989.0e186;
     break label$5;
    }
    $2_1 = 600834047;
    $4_1 = $10_1;
    $9_1 = 1.0;
    if (($2_1 | 0) == ($4_1 | 0) & 0 | $2_1 >>> 0 < $4_1 >>> 0) {
     break label$5
    }
    $5_1 = $5_1 * 5260135901548373507240989.0e186;
    $6_1 = $6_1 * 5260135901548373507240989.0e186;
    $9_1 = 1.90109156629516e-211;
   }
   $0_1 = $5_1 * 134217729.0;
   $0_1 = $0_1 + ($5_1 - $0_1);
   $1_1 = $5_1 - $0_1;
   $12_1 = $1_1 * $1_1;
   $13_1 = ($0_1 + $0_1) * $1_1;
   $1_1 = $5_1 * $5_1;
   $0_1 = $12_1 + ($13_1 + ($0_1 * $0_1 - $1_1));
   $5_1 = $6_1 * $6_1;
   $12_1 = $1_1;
   $13_1 = $0_1;
   $0_1 = $6_1 * 134217729.0;
   $0_1 = $0_1 + ($6_1 - $0_1);
   $1_1 = $6_1 - $0_1;
   $5_1 = $9_1 * Math_sqrt($5_1 + ($12_1 + ($13_1 + ($1_1 * $1_1 + (($0_1 + $0_1) * $1_1 + ($0_1 * $0_1 - $5_1))))));
  }
  return $5_1;
 }

 function $7($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $3_1 = wasm2js_scratch_load_i32(1) | 0;
  $9_1 = wasm2js_scratch_load_i32(0) | 0;
  $8_1 = $9_1 + 0 | 0;
  $11_1 = $3_1;
  $2_1 = $3_1 - 1072562176 | 0;
  $3_1 = $8_1;
  $4_1 = 198911;
  $2_1 = $5_1 >>> 0 > $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  if (!(($4_1 | 0) == ($2_1 | 0) & 0 | $2_1 >>> 0 > $4_1 >>> 0)) {
   $0_1 = $0_1 + -1.0;
   $7_1 = $0_1 * 134217728.0;
   $7_1 = $0_1 + $7_1 - $7_1;
   $12_1 = $7_1 * $7_1 * -.5;
   $13_1 = $0_1 + $12_1;
   $10_1 = $0_1 * $0_1;
   $6_1 = $0_1 * $10_1;
   return $13_1 + ($6_1 * ($6_1 * ($6_1 * ($6_1 * -.08328363062289341 + ($10_1 * .09181994006195467 + ($0_1 * -.10000486757818193 + .11110712032936046))) + ($10_1 * -.12499997863982555 + ($0_1 * .14285715076560868 + -.16666666669929706))) + ($10_1 * .19999999999320328 + ($0_1 * -.24999999999998432 + .3333333333333352))) + (($0_1 - $7_1) * -.5 * ($0_1 + $7_1) + ($12_1 + ($0_1 - $13_1))));
  }
  $3_1 = $11_1;
  $5_1 = $9_1;
  $4_1 = 48;
  $1_1 = $4_1 & 31;
  if (($4_1 & 63) >>> 0 >= 32) {
   $1_1 = $3_1 >>> $1_1 | 0
  } else {
   $1_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  label$2 : {
   if ($1_1 - 32752 >>> 0 <= 4294934559) {
    $6_1 = -infinity;
    if ($0_1 == 0.0) {
     break label$2
    }
    if (!(($9_1 | 0) != 0 | ($11_1 | 0) != 2146435072)) {
     return $0_1
    }
    $2_1 = 0;
    if (!(!(($11_1 | 0) <= ($2_1 | 0) & 0 | ($2_1 | 0) > ($3_1 | 0)) & ($1_1 & 32752) != 32752)) {
     $0_1 = $0_1 - $0_1;
     return $0_1 / $0_1;
    }
    wasm2js_scratch_store_f64(+($0_1 * 4503599627370496.0));
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $1_1 = (wasm2js_scratch_load_i32(0) | 0) + 0 | 0;
    $8_1 = $4_1 - 54525952 | 0;
    $9_1 = $1_1;
    $11_1 = $1_1 >>> 0 < $2_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
   }
   $1_1 = $11_1 - 1072037888 | 0;
   $2_1 = 0;
   $3_1 = $2_1 + $9_1 | 0;
   $1_1 = $3_1 >>> 0 < $2_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
   $8_1 = $3_1;
   $4_1 = $3_1;
   $3_1 = $1_1;
   $8_1 = $4_1;
   $2_1 = 52;
   $5_1 = $2_1 & 31;
   if (($2_1 & 63) >>> 0 >= 32) {
    $4_1 = $1_1 >> 31;
    $1_1 = $1_1 >> $5_1;
   } else {
    $4_1 = $1_1 >> $5_1;
    $1_1 = ((1 << $5_1) - 1 & $1_1) << 32 - $5_1 | $8_1 >>> $5_1;
   }
   $10_1 = +($1_1 >>> 0) + +($4_1 | 0) * 4294967296.0;
   $0_1 = $10_1 * .6931471805598903;
   $4_1 = $3_1;
   $1_1 = $8_1;
   $2_1 = 45;
   $5_1 = $2_1 & 31;
   if (($2_1 & 63) >>> 0 >= 32) {
    $1_1 = $4_1 >>> $5_1 | 0
   } else {
    $1_1 = ((1 << $5_1) - 1 & $4_1) << 32 - $5_1 | $1_1 >>> $5_1
   }
   $1_1 = ($1_1 & 127) << 4;
   $6_1 = $0_1 + HEAPF64[$1_1 + 69944 >> 3];
   $8_1 = $9_1;
   $2_1 = 0;
   $9_1 = $9_1 - $2_1 | 0;
   $0_1 = HEAPF64[$1_1 + 69936 >> 3];
   $3_1 = $11_1 - (($3_1 & -1048576) + ($2_1 >>> 0 > $8_1 >>> 0) | 0) | 0;
   wasm2js_scratch_store_i32(0, $9_1 | 0);
   wasm2js_scratch_store_i32(1, $3_1 | 0);
   $0_1 = $0_1 * (+wasm2js_scratch_load_f64() - HEAPF64[$1_1 + 71984 >> 3] - HEAPF64[$1_1 + 71992 >> 3]);
   $12_1 = $6_1 + $0_1;
   $7_1 = $0_1 * $0_1;
   $6_1 = $12_1 + ($0_1 * $7_1 * ($7_1 * ($0_1 * -.16667054827627667 + .20000304511814496) + ($0_1 * -.2499999999622955 + .33333333331825593)) + ($7_1 * -.5000000000000001 + ($10_1 * 5.497923018708371e-14 + ($0_1 + ($6_1 - $12_1)))));
  }
  return $6_1;
 }

 function $8($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  wasm2js_scratch_store_f64(+$0_1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  label$1 : {
   $3_1 = $2_1 >>> 20 & 2047;
   if ($3_1 - 969 >>> 0 < 63) {
    $7_1 = $3_1;
    break label$1;
   }
   if ($3_1 >>> 0 < 969) {
    return 1.0
   }
   if ($3_1 >>> 0 < 1033) {
    break label$1
   }
   if (!(($4_1 | 0) != 0 | ($2_1 | 0) != -1048576)) {
    return 0.0
   }
   if (($3_1 | 0) == 2047) {
    return $0_1 + 1.0
   }
   return ($2_1 | 0) >= 0 ? infinity : 0.0;
  }
  $5_1 = $0_1 * 184.6649652337873 + 6755399441055744.0;
  $1_1 = $5_1 + -6755399441055744.0;
  $0_1 = $1_1 * -1.2864023111638346e-14 + ($1_1 * -.005415212348111709 + $0_1);
  $1_1 = $0_1 * $0_1;
  $6_1 = $1_1 * $1_1 * ($0_1 * .008333335853059549 + .0416666808410674);
  $1_1 = $1_1 * ($0_1 * .16666666666665886 + .49999999999996786);
  wasm2js_scratch_store_f64(+$5_1);
  wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $3_1 = $4_1 << 4 & 2032;
  $0_1 = $6_1 + ($1_1 + (HEAPF64[$3_1 + 74144 >> 3] + $0_1));
  $8_1 = HEAP32[$3_1 + 74156 >> 2];
  $2_1 = $4_1 << 13;
  $3_1 = 0 + HEAP32[$3_1 + 74152 >> 2] | 0;
  $2_1 = $2_1 + $8_1 | 0;
  $2_1 = $3_1 >>> 0 < $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  if (!$7_1) {
   __inlined_func$24 : {
    if (!($4_1 & -2147483648)) {
     $2_1 = $2_1 - 1058013184 | 0;
     wasm2js_scratch_store_i32(0, $3_1 | 0);
     wasm2js_scratch_store_i32(1, $2_1 | 0);
     $1_1 = +wasm2js_scratch_load_f64();
     $0_1 = ($1_1 * $0_1 + $1_1) * 5486124068793688683255936.0e279;
     break __inlined_func$24;
    }
    $2_1 = $2_1 + 1071644672 | 0;
    wasm2js_scratch_store_i32(0, $3_1 | 0);
    wasm2js_scratch_store_i32(1, $2_1 | 0);
    $1_1 = +wasm2js_scratch_load_f64();
    $5_1 = $1_1 * $0_1;
    $0_1 = $5_1 + $1_1;
    if ($0_1 < 1.0) {
     $6_1 = $0_1 + 1.0;
     $0_1 = $6_1 + ($5_1 + ($1_1 - $0_1) + ($0_1 + (1.0 - $6_1))) + -1.0;
    }
    $0_1 = $0_1 * 2.2250738585072014e-308;
   }
   return $0_1;
  }
  wasm2js_scratch_store_i32(0, $3_1 | 0);
  wasm2js_scratch_store_i32(1, $2_1 | 0);
  $1_1 = +wasm2js_scratch_load_f64();
  return $1_1 * $0_1 + $1_1;
 }

 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0;
  $2_1 = global$0 - 96 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 80 >> 2] = 0;
  HEAP32[$2_1 + 84 >> 2] = 1082525696;
  HEAP32[$2_1 + 72 >> 2] = 0;
  HEAP32[$2_1 + 76 >> 2] = 1081651200;
  HEAP32[$2_1 + 64 >> 2] = 0;
  HEAP32[$2_1 + 68 >> 2] = 1080434688;
  HEAP32[$2_1 + 56 >> 2] = 0;
  HEAP32[$2_1 + 60 >> 2] = 1079246848;
  HEAP32[$2_1 + 48 >> 2] = 0;
  HEAP32[$2_1 + 52 >> 2] = 1077477376;
  HEAP32[$2_1 + 32 >> 2] = 0;
  HEAP32[$2_1 + 36 >> 2] = 1079656448;
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP32[$2_1 + 28 >> 2] = 1079246848;
  HEAP32[$2_1 + 16 >> 2] = 0;
  HEAP32[$2_1 + 20 >> 2] = 1079050240;
  HEAP32[$2_1 + 8 >> 2] = 0;
  HEAP32[$2_1 + 12 >> 2] = 1078362112;
  HEAP32[$2_1 >> 2] = 0;
  HEAP32[$2_1 + 4 >> 2] = 1077411840;
  $1_1 = $1_1 > 1.0 ? $1_1 : 1.0;
  $4_1 = $1_1 < 5.0 ? $1_1 : 5.0;
  $5_1 = ~~$4_1;
  $3_1 = $5_1 << 3;
  $6_1 = $3_1 - 8 | 0;
  $1_1 = 1.0 / $0_1;
  $7_1 = $1_1 * $1_1;
  $0_1 = HEAPF64[$6_1 + $2_1 >> 3] * $7_1;
  $9_1 = HEAPF64[$6_1 + ($2_1 + 48 | 0) >> 3];
  $8_1 = $5($1_1, 4.0);
  $1_1 = $4($0_1 + ($9_1 * $8_1 + 1.0)) * 10.0;
  $0_1 = $4_1 - +($5_1 | 0);
  if ($0_1 != 0.0) {
   HEAP32[$2_1 + 80 >> 2] = 0;
   HEAP32[$2_1 + 84 >> 2] = 1082525696;
   HEAP32[$2_1 + 72 >> 2] = 0;
   HEAP32[$2_1 + 76 >> 2] = 1081651200;
   HEAP32[$2_1 + 64 >> 2] = 0;
   HEAP32[$2_1 + 68 >> 2] = 1080434688;
   HEAP32[$2_1 + 56 >> 2] = 0;
   HEAP32[$2_1 + 60 >> 2] = 1079246848;
   HEAP32[$2_1 + 48 >> 2] = 0;
   HEAP32[$2_1 + 52 >> 2] = 1077477376;
   HEAP32[$2_1 + 32 >> 2] = 0;
   HEAP32[$2_1 + 36 >> 2] = 1079656448;
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 28 >> 2] = 1079246848;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 1079050240;
   HEAP32[$2_1 + 8 >> 2] = 0;
   HEAP32[$2_1 + 12 >> 2] = 1078362112;
   HEAP32[$2_1 >> 2] = 0;
   HEAP32[$2_1 + 4 >> 2] = 1077411840;
   $1_1 = (1.0 - $0_1) * $1_1 + $0_1 * ($4(HEAPF64[$2_1 + $3_1 >> 3] * $7_1 + (HEAPF64[$3_1 + ($2_1 + 48 | 0) >> 3] * $8_1 + 1.0)) * 10.0);
  }
  global$0 = $2_1 + 96 | 0;
  return $1_1;
 }

 function $10($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, wasm2js_f64$0 = 0.0, wasm2js_f64$1 = 0.0, wasm2js_i32$0 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  $10_1 = $1_1 + $2_1;
  $10_1 = $10_1 / Math_sqrt($0_1 * $0_1 + $10_1 * $10_1);
  $1($11_1, $10_1 - $3_1, -$4_1, $3_1 + $10_1, $4_1);
  $12_1 = $9_1 / 47.7;
  $3_1 = $5_1 * ($8($0_1 / -5.0e4) * -.8 + 1.0);
  $3_1 = $12_1 * ($3_1 * .78 * $8($5($3_1, .25) * -.5)) * $10_1;
  $4_1 = (wasm2js_f64$0 = 4.5399929762484854e-05, wasm2js_f64$1 = $8(-$3_1), wasm2js_i32$0 = $3_1 > 10.0, wasm2js_i32$0 ? wasm2js_f64$0 : wasm2js_f64$1);
  $3_1 = HEAPF64[$11_1 >> 3] * $4_1;
  $4_1 = HEAPF64[$11_1 + 8 >> 3] * $4_1;
  $13_1 = $3_1 * $3_1 + $4_1 * $4_1;
  label$1 : {
   if (!($13_1 < .25)) {
    if (!($10_1 > $13_1)) {
     break label$1
    }
   }
   $10_1 = Math_sqrt($10_1 / $13_1);
   $4_1 = $4_1 * $10_1;
   $3_1 = $3_1 * $10_1;
  }
  $10_1 = ($12_1 + $12_1) * $1_1 * $2_1 / $0_1;
  if ($10_1 > 1.5707963267948966) {
   $10_1 = -2.4674011002723395 / $10_1 + 3.141592653589793
  }
  $2_1 = $11($10_1);
  $10_1 = $3_1 + $12($10_1);
  $1_1 = $10_1 * $10_1;
  $10_1 = $4_1 - $2_1;
  $10_1 = $4($1_1 + $10_1 * $10_1);
  global$0 = $11_1 + 16 | 0;
  $3_1 = 1.0 / ($5_1 * $9_1 / ($8_1 < 1.0e4 ? 1.0e4 : $8_1) + 1.0);
  return $3_1 * ($10_1 * -10.0) + ($6_1 * $0_1 + $7_1) * (1.0 - $3_1);
 }

 function $11($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  wasm2js_scratch_store_f64(+$0_1);
  $8_1 = wasm2js_scratch_load_i32(1) | 0;
  $10_1 = wasm2js_scratch_load_i32(0) | 0;
  $9_1 = 32;
  $2_1 = $9_1 & 31;
  if ($9_1 >>> 0 >= 32) {
   $2_1 = $8_1 >>> $2_1 | 0
  } else {
   $2_1 = ((1 << $2_1) - 1 & $8_1) << 32 - $2_1 | $10_1 >>> $2_1
  }
  $2_1 = $2_1 & 2147483647;
  label$1 : {
   if ($2_1 >>> 0 <= 1072243195) {
    if ($2_1 >>> 0 < 1045430272) {
     break label$1
    }
    $1_1 = $0_1 * $0_1;
    $0_1 = $0_1 * $1_1 * ($1_1 * ($1_1 * ($1_1 * $1_1) * ($1_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($1_1 * ($1_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249)) + -.16666666666666632) + $0_1;
    break label$1;
   }
   if ($2_1 >>> 0 >= 2146435072) {
    $0_1 = $0_1 - $0_1;
    break label$1;
   }
   $2_1 = $22($0_1, $6_1);
   $1_1 = HEAPF64[$6_1 >> 3];
   $0_1 = $1_1 * $1_1;
   $4_1 = $0_1 * $0_1;
   $5_1 = HEAPF64[$6_1 + 8 >> 3];
   label$4 : {
    switch (($2_1 & 3) - 1 | 0) {
    default:
     $3_1 = $1_1 * $0_1;
     $0_1 = $1_1 - ($0_1 * ($5_1 * .5 - $3_1 * ($0_1 * $4_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $3_1 * .16666666666666632);
     break label$1;
    case 0:
     $3_1 = $0_1 * .5;
     $7_1 = 1.0 - $3_1;
     $0_1 = $7_1 + (1.0 - $7_1 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $4_1 * $4_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1));
     break label$1;
    case 1:
     $3_1 = $1_1 * $0_1;
     $0_1 = -($1_1 - ($0_1 * ($5_1 * .5 - $3_1 * ($0_1 * $4_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $3_1 * .16666666666666632));
     break label$1;
    case 2:
     break label$4;
    };
   }
   $3_1 = $0_1 * .5;
   $7_1 = 1.0 - $3_1;
   $0_1 = -($7_1 + (1.0 - $7_1 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $4_1 * $4_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1)));
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1;
 }

 function $12($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  wasm2js_scratch_store_f64(+$0_1);
  $8_1 = wasm2js_scratch_load_i32(1) | 0;
  $10_1 = wasm2js_scratch_load_i32(0) | 0;
  $9_1 = 32;
  $3_1 = $9_1 & 31;
  if ($9_1 >>> 0 >= 32) {
   $3_1 = $8_1 >>> $3_1 | 0
  } else {
   $3_1 = ((1 << $3_1) - 1 & $8_1) << 32 - $3_1 | $10_1 >>> $3_1
  }
  $3_1 = $3_1 & 2147483647;
  label$1 : {
   if ($3_1 >>> 0 <= 1072243195) {
    $1_1 = 1.0;
    if ($3_1 >>> 0 < 1044816030) {
     break label$1
    }
    $1_1 = $0_1 * $0_1;
    $2_1 = $1_1 * .5;
    $5_1 = 1.0 - $2_1;
    $2_1 = 1.0 - $5_1 - $2_1;
    $4_1 = $2_1;
    $2_1 = $1_1 * $1_1;
    $1_1 = $5_1 + ($4_1 + ($1_1 * ($1_1 * ($1_1 * ($1_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($1_1 * ($1_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) + $0_1 * -0.0));
    break label$1;
   }
   $1_1 = $0_1 - $0_1;
   if ($3_1 >>> 0 >= 2146435072) {
    break label$1
   }
   $3_1 = $22($0_1, $6_1);
   $1_1 = HEAPF64[$6_1 >> 3];
   $0_1 = $1_1 * $1_1;
   $2_1 = $0_1 * $0_1;
   $5_1 = HEAPF64[$6_1 + 8 >> 3];
   label$4 : {
    switch (($3_1 & 3) - 1 | 0) {
    default:
     $4_1 = $0_1 * .5;
     $7_1 = 1.0 - $4_1;
     $1_1 = $7_1 + (1.0 - $7_1 - $4_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1));
     break label$1;
    case 0:
     $4_1 = $1_1 * $0_1;
     $1_1 = -($1_1 - ($0_1 * ($5_1 * .5 - $4_1 * ($0_1 * $2_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $4_1 * .16666666666666632));
     break label$1;
    case 1:
     $4_1 = $0_1 * .5;
     $7_1 = 1.0 - $4_1;
     $1_1 = -($7_1 + (1.0 - $7_1 - $4_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1)));
     break label$1;
    case 2:
     break label$4;
    };
   }
   $4_1 = $1_1 * $0_1;
   $1_1 = $1_1 - ($0_1 * ($5_1 * .5 - $4_1 * ($0_1 * $2_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1 + $4_1 * .16666666666666632);
  }
  global$0 = $6_1 + 16 | 0;
  return $1_1;
 }

 function $13($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0;
  $6_1 = ~~HEAPF64[$0_1 >> 3];
  $5_1 = HEAPF64[$0_1 + 8 >> 3];
  $1_1 = $14($1_1 / $5_1, 0.0);
  $11_1 = +($6_1 | 0);
  $7_1 = $6_1 - ~~$14($11_1, $2_1 / $5_1) | 0;
  $9_1 = ~~$1_1;
  if (($7_1 | 0) <= ($9_1 | 0)) {
   $2_1 = $14(+($9_1 | 0), 1.0);
   $7_1 = $6_1 - ~~$14($11_1, +($7_1 | 0) + 1.0) | 0;
   $9_1 = ~~$2_1;
  }
  $6_1 = 3;
  $13_1 = ($9_1 << 3) + $0_1 | 0;
  $1_1 = HEAPF64[$13_1 + 16 >> 3];
  $5_1 = HEAPF64[(($7_1 << 3) + $0_1 | 0) + 16 >> 3];
  $2_1 = ($1_1 + $5_1) * .5;
  $0_1 = $7_1 - $9_1 | 0;
  $8_1 = +($0_1 | 0);
  $12_1 = $8_1 * -.5;
  $1_1 = $12_1 * (($1_1 - $5_1) * .5);
  if (($0_1 | 0) >= 2) {
   $0_1 = $13_1 + 24 | 0;
   $5_1 = $12_1;
   while (1) {
    $10_1 = HEAPF64[$0_1 >> 3];
    $2_1 = $2_1 + $10_1;
    $5_1 = $5_1 + 1.0;
    $1_1 = $10_1 * $5_1 + $1_1;
    $10_1 = +($6_1 >>> 0);
    $0_1 = $0_1 + 8 | 0;
    $6_1 = $6_1 + 1 | 0;
    if ($8_1 >= $10_1) {
     continue
    }
    break;
   };
  }
  $2_1 = $2_1 / $8_1;
  $1_1 = $1_1 * 12.0 / (($8_1 * $8_1 + 2.0) * $8_1);
  $5_1 = $12_1 + +($7_1 | 0);
  HEAPF64[$3_1 >> 3] = $2_1 - $1_1 * $5_1;
  HEAPF64[$4_1 >> 3] = $1_1 * ($11_1 - $5_1) + $2_1;
 }

 function $14($0_1, $1_1) {
  if ($0_1 == $0_1) {
   if ($1_1 != $1_1) {
    return $1_1
   }
   $0_1 = $0_1 > $1_1 ? $0_1 - $1_1 : 0.0;
  }
  return $0_1;
 }

 function $15($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, wasm2js_f64$0 = 0.0, wasm2js_f64$1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$2 = 0.0, wasm2js_f64$3 = 0.0, wasm2js_i32$1 = 0;
  $12_1 = $9_1 / 47.7;
  $9_1 = HEAPF64[$11_1 >> 3];
  label$1 : {
   label$2 : {
    if ($9_1 > 15.0) {
     $4_1 = $0_1 / $7_1;
     break label$2;
    }
    $13_1 = $6_1 / $5_1;
    $3_1 = $3_1 - $4_1;
    if ($3_1 < 0.0) {
     $13_1 = 1.0 / $13_1;
     $3_1 = -$3_1;
    }
    $4_1 = $0_1 / $7_1;
    $1_1 = $4_1 + ($1_1 + $2_1);
    $7_1 = ($12_1 + $12_1) * $1_1;
    $6_1 = $6_1 * $7_1;
    $2_1 = $5_1 * $7_1;
    if ($2_1 < .2) {
     $5_1 = 1001.0;
     if ($6_1 < .2) {
      break label$1
     }
    }
    $5_1 = $0_1 - $3_1;
    $3_1 = $0_1 + $3_1;
    $7_1 = $5_1 * $3_1 * $1_1 * .25 / $0_1;
    $1_1 = $7_1 / 1755.6;
    $7_1 = $7_1 / 8.0e3;
    $7_1 = $1_1 * (($8_1 * $8_1 * 5.67e-06 + ($8_1 * -.00232 + .031)) * $8(-$5($7_1 > 1.7 ? 1.7 : $7_1, 6.0)) + 1.0);
    $1_1 = $9($2_1, $7_1);
    $14_1 = $9($6_1, $7_1);
    $15_1 = $4($7_1 > 1.0 ? $7_1 : 1.0);
    $5_1 = $5_1 / $3_1;
    $16_1 = $4($5_1 < .1 ? .1 : $5_1);
    $3_1 = ($1_1 + $14_1) * .5;
    $5_1 = $13_1 / $5_1;
    $5_1 = (wasm2js_f64$0 = (wasm2js_f64$2 = -1.0, wasm2js_f64$3 = $4($5_1), wasm2js_i32$1 = $5_1 < .1, wasm2js_i32$1 ? wasm2js_f64$2 : wasm2js_f64$3), wasm2js_f64$1 = 1.0, wasm2js_i32$0 = $5_1 < 10.0, wasm2js_i32$0 ? wasm2js_f64$0 : wasm2js_f64$1) * ($16_1 * ((.6 - $15_1) * 6.0));
    $5_1 = $3_1 + ($3_1 < $5_1 ? $3_1 : $5_1);
    $5_1 = $5_1 > 0.0 ? $5_1 : 0.0;
    if ($7_1 < 1.0) {
     $1_1 = $7_1 * $5_1;
     $5_1 = $2_1 + $6_1;
     $6_1 = (1.4142135623730951 / $2_1 + 1.0) * (1.4142135623730951 / $6_1 + 1.0);
     $5_1 = $1_1 + $4($5_1 * ($6_1 * $6_1) / ($5_1 + 2.8284271247461903)) * ((1.0 - $7_1) * 10.0);
    }
    $9_1 = $5_1 > 15.0 ? ($9_1 >= 0.0 ? $9_1 : $5_1) : $5_1;
   }
   HEAPF64[$11_1 >> 3] = $9_1;
   $7_1 = $4_1 - $10_1;
   $0_1 = $0_1 * $7_1;
   $11_1 = ($0_1 <= 1.0e4 ? 0 : $0_1 <= 7.0e4 ? 1 : 2) << 3;
   $6_1 = HEAPF64[$11_1 + 65568 >> 3];
   $5_1 = HEAPF64[$11_1 + 65536 >> 3];
   $10_1 = HEAPF64[$11_1 + 65600 >> 3];
   $4_1 = $4($0_1);
   $12_1 = $4($12_1 * 47.7 * $5($7_1, 4.0));
   $5_1 = $9_1 + (($8_1 + -301.0) * -.1 * $8($0_1 / -4.0e4) + ($12_1 * 10.0 + ($10_1 * $4_1 + ($5_1 + $6_1 * $0_1))));
  }
  return $5_1;
 }

 function $16() {
  return 80368;
 }

 function $17() {
  return 342544;
 }

 function $18($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  $2_1 = $2_1 | 0;
  $3_1 = +$3_1;
  $4_1 = +$4_1;
  $5_1 = $5_1 | 0;
  $6_1 = +$6_1;
  $7_1 = +$7_1;
  $8_1 = $8_1 | 0;
  $9_1 = +$9_1;
  $10_1 = +$10_1;
  $11_1 = +$11_1;
  var $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0.0, $18_1 = 0.0, $19 = 0.0, $20 = 0, $21_1 = 0.0, $22_1 = 0.0, $23 = 0.0, $24 = 0.0, $25_1 = 0, $26 = 0.0, $27 = 0.0, $28 = 0.0, $29 = 0, $30 = 0, $31 = 0.0, $32 = 0, $33 = 0, $34 = 0.0, $35 = 0.0, $36 = 0.0, $37 = 0, wasm2js_f64$0 = 0.0, wasm2js_f64$1 = 0.0, wasm2js_i32$0 = 0;
  $14_1 = global$0 - 4080 | 0;
  global$0 = $14_1;
  $12_1 = -1;
  $13_1 = HEAPF64[10046];
  label$1 : {
   if ($13_1 < 2.0) {
    break label$1
   }
   if ($13_1 > 32768.0) {
    break label$1
   }
   $21_1 = HEAPF64[10047];
   if ($21_1 <= 0.0) {
    break label$1
   }
   $25_1 = $0_1 < 1.0 | $0_1 > 1.0e3;
   $12_1 = 1e3;
   label$2 : {
    label$3 : {
     label$4 : {
      if ($0_1 < .5) {
       break label$4
      }
      if ($0_1 > 3.0e3) {
       break label$4
      }
      $12_1 = $25_1 | 2;
      $25_1 = $1_1 < 1.0 ? $12_1 : $1_1 > 1.0e3 ? $12_1 : $25_1;
      $12_1 = 1001;
      if ($1_1 < .5) {
       break label$4
      }
      if ($1_1 > 3.0e3) {
       break label$4
      }
      if ($2_1 - 8 >>> 0 < 4294967289) {
       $12_1 = 1002;
       break label$4;
      }
      $12_1 = 1008;
      if ($3_1 < 250.0) {
       break label$4
      }
      if ($3_1 > 400.0) {
       break label$4
      }
      $12_1 = $25_1 | 4;
      $25_1 = $4_1 < 40.0 ? $12_1 : $4_1 > 1.0e4 ? $12_1 : $25_1;
      $12_1 = 1009;
      if ($4_1 < 20.0) {
       break label$4
      }
      if ($4_1 > 2.0e4) {
       break label$4
      }
      if ($5_1 >>> 0 > 1) {
       $12_1 = 1010;
       break label$4;
      }
      if ($6_1 < 1.0) {
       $12_1 = 1011;
       break label$4;
      }
      if ($7_1 <= 0.0) {
       $12_1 = 1012;
       break label$4;
      }
      $12_1 = 1014;
      if (($8_1 | 0) < 0) {
       break label$4
      }
      $16_1 = $8_1 - 4 | 0;
      if ($16_1 >>> 0 <= 15 & (64575 >>> $16_1 & 1)) {
       break label$4
      }
      if ($8_1 >>> 0 > 33) {
       break label$4
      }
      if ($8_1 - 24 >>> 0 < 6) {
       break label$4
      }
      $12_1 = 1005;
      if ($11_1 <= 0.0) {
       break label$4
      }
      if ($11_1 >= 100.0) {
       break label$4
      }
      $12_1 = 1003;
      if ($9_1 <= 0.0) {
       break label$4
      }
      if ($9_1 >= 100.0) {
       break label$4
      }
      $12_1 = 1004;
      if ($10_1 <= 0.0) {
       break label$4
      }
      if ($10_1 >= 100.0) {
       break label$4
      }
      $29 = ~~$13_1;
      $12_1 = $29 + 1 | 0;
      $20 = ~~(+($29 | 0) * .1);
      label$10 : {
       if (($29 - $20 | 0) < ($20 | 0)) {
        $32 = $12_1 - ($20 << 1) | 0;
        break label$10;
       }
       $33 = $20 << 1;
       $37 = $29 - $33 | 0;
       $32 = $12_1 - $33 | 0;
       $30 = $32 & 3;
       if ($30) {
        $12_1 = ($20 << 3) + 80384 | 0;
        $16_1 = $30;
        while (1) {
         $15_1 = $15_1 + HEAPF64[$12_1 >> 3];
         $12_1 = $12_1 + 8 | 0;
         $16_1 = $16_1 - 1 | 0;
         if ($16_1) {
          continue
         }
         break;
        };
        $20 = $20 + $30 | 0;
       }
       if ($37 >>> 0 < 3) {
        break label$10
       }
       $12_1 = ($20 << 3) + 80408 | 0;
       $16_1 = (($29 - $30 | 0) - $33 | 0) + 1 | 0;
       while (1) {
        $15_1 = $15_1 + HEAPF64[$12_1 - 24 >> 3] + HEAPF64[$12_1 - 16 >> 3] + HEAPF64[$12_1 - 8 >> 3] + HEAPF64[$12_1 >> 3];
        $12_1 = $12_1 + 32 | 0;
        $16_1 = $16_1 - 4 | 0;
        if ($16_1) {
         continue
        }
        break;
       };
      }
      $15_1 = $15_1 / +($32 | 0);
      if ($15_1 != 0.0) {
       $3_1 = $3_1 * $8($15_1 / -9460.0)
      }
      $24 = $8($3_1 / 179.3) * -.04665 + 1.0;
      $26 = infinity;
      $15_1 = $7_1 * 18.0e3 / $4_1;
      $28 = $15_1;
      label$17 : {
       if (Math_abs($15_1) == infinity) {
        break label$17
       }
       $26 = $6_1 + -1.0;
       if (Math_abs($26) == infinity) {
        if ($26 > 0.0) {
         wasm2js_scratch_store_f64(0.0);
         $12_1 = wasm2js_scratch_load_i32(1) | 0;
         $30 = wasm2js_scratch_load_i32(0) | 0;
         $12_1 = $12_1 & 2147483647;
         wasm2js_scratch_store_f64(+$15_1);
         $16_1 = wasm2js_scratch_load_i32(1) | 0;
         $20 = wasm2js_scratch_load_i32(0) & 0;
         $12_1 = $12_1 | $16_1 & -2147483648;
         wasm2js_scratch_store_i32(0, $20 | $30);
         wasm2js_scratch_store_i32(1, $12_1 | 0);
         $28 = (wasm2js_f64$0 = $15_1, wasm2js_f64$1 = +wasm2js_scratch_load_f64(), wasm2js_i32$0 = $15_1 != $15_1, wasm2js_i32$0 ? wasm2js_f64$0 : wasm2js_f64$1);
         break label$17;
        }
        wasm2js_scratch_store_f64(+$26);
        $12_1 = wasm2js_scratch_load_i32(1) | 0;
        $30 = wasm2js_scratch_load_i32(0) | 0;
        $12_1 = $12_1 & 2147483647;
        wasm2js_scratch_store_f64(+$15_1);
        $16_1 = wasm2js_scratch_load_i32(1) | 0;
        $20 = wasm2js_scratch_load_i32(0) & 0;
        $12_1 = $12_1 | $16_1 & -2147483648;
        wasm2js_scratch_store_i32(0, $20 | $30);
        wasm2js_scratch_store_i32(1, $12_1 | 0);
        $28 = +wasm2js_scratch_load_f64();
        $26 = $15_1 == $15_1 ? 0.0 : $15_1;
        break label$17;
       }
       $7_1 = $15_1;
       $19 = $15_1 + $26;
       __inlined_func$19 : {
        if (!($26 == $26 & $15_1 == $15_1)) {
         break __inlined_func$19
        }
        wasm2js_scratch_store_f64(+$26);
        $20 = wasm2js_scratch_load_i32(1) | 0;
        $37 = wasm2js_scratch_load_i32(0) | 0;
        $33 = $20;
        if (!($37 | $20 - 1072693248)) {
         $19 = $21($7_1);
         break __inlined_func$19;
        }
        $16_1 = $33 >>> 30 & 2;
        wasm2js_scratch_store_f64(+$7_1);
        $12_1 = wasm2js_scratch_load_i32(1) | 0;
        $30 = wasm2js_scratch_load_i32(0) | 0;
        $20 = $16_1 | $12_1 >>> 31;
        label$30 : {
         label$41 : {
          label$5 : {
           label$6 : {
            label$7 : {
             $12_1 = $12_1 & 2147483647;
             if (!($30 | $12_1)) {
              switch ($20 - 2 | 0) {
              case 1:
               break label$6;
              case 0:
               break label$7;
              default:
               break label$30;
              }
             }
             $33 = $33 & 2147483647;
             if (!($37 | $33)) {
              wasm2js_scratch_store_f64(1.5707963267948966);
              $20 = wasm2js_scratch_load_i32(1) | 0;
              $16_1 = wasm2js_scratch_load_i32(0) | 0;
              $32 = $20 & 2147483647;
              wasm2js_scratch_store_f64(+$7_1);
              $12_1 = wasm2js_scratch_load_i32(1) | 0;
              $30 = wasm2js_scratch_load_i32(0) & 0;
              $20 = $32 | $12_1 & -2147483648;
              wasm2js_scratch_store_i32(0, $16_1 | $30);
              wasm2js_scratch_store_i32(1, $20 | 0);
              $19 = +wasm2js_scratch_load_f64();
              break __inlined_func$19;
             }
             if (($33 | 0) != 2146435072) {
              break label$5
             }
             if (($12_1 | 0) != 2146435072) {
              break label$41
             }
             $19 = HEAPF64[($20 << 3) + 66880 >> 3];
             break __inlined_func$19;
            }
            $19 = 3.141592653589793;
            break __inlined_func$19;
           }
           $19 = -3.141592653589793;
           break __inlined_func$19;
          }
          if (!(($12_1 | 0) != 2146435072 & $12_1 >>> 0 <= $33 + 67108864 >>> 0)) {
           wasm2js_scratch_store_f64(1.5707963267948966);
           $20 = wasm2js_scratch_load_i32(1) | 0;
           $16_1 = wasm2js_scratch_load_i32(0) | 0;
           $32 = $20 & 2147483647;
           wasm2js_scratch_store_f64(+$7_1);
           $12_1 = wasm2js_scratch_load_i32(1) | 0;
           $30 = wasm2js_scratch_load_i32(0) & 0;
           $20 = $32 | $12_1 & -2147483648;
           wasm2js_scratch_store_i32(0, $16_1 | $30);
           wasm2js_scratch_store_i32(1, $20 | 0);
           $19 = +wasm2js_scratch_load_f64();
           break __inlined_func$19;
          }
          label$122 : {
           if ($16_1) {
            $22_1 = 0.0;
            if ($33 >>> 0 > $12_1 + 67108864 >>> 0) {
             break label$122
            }
           }
           $22_1 = $21(Math_abs($7_1 / $26));
          }
          $7_1 = $22_1;
          label$143 : {
           switch ($20 - 1 | 0) {
           case 0:
            $19 = -$7_1;
            break __inlined_func$19;
           case 1:
            $19 = 3.141592653589793 - ($7_1 + -1.2246467991473532e-16);
            break __inlined_func$19;
           case 2:
            break label$143;
           default:
            break label$30;
           };
          }
          $19 = $7_1 + -1.2246467991473532e-16 + -3.141592653589793;
          break __inlined_func$19;
         }
         $7_1 = HEAPF64[($20 << 3) + 66912 >> 3];
        }
        $19 = $7_1;
       }
       $7_1 = $6($26, $15_1);
       $26 = nan;
       if (!($7_1 >= 0.0)) {
        $28 = nan;
        break label$17;
       }
       $28 = nan;
       $7_1 = Math_sqrt($7_1);
       wasm2js_scratch_store_f64(+$7_1);
       $12_1 = wasm2js_scratch_load_i32(1) | 0;
       if (wasm2js_scratch_load_i32(0) >>> 0 < 0 & ($12_1 | 0) <= 0 | ($12_1 | 0) < 0) {
        break label$17
       }
       $28 = $19 * .5;
       if ($28 != $28) {
        $26 = infinity;
        if ($7_1 == infinity) {
         break label$17
        }
        $26 = $28;
        break label$17;
       }
       $18_1 = $11($28);
       $19 = $12($28) * $7_1;
       $26 = $19 == $19 ? $19 : 0.0;
       $7_1 = $18_1 * $7_1;
       $28 = $7_1 == $7_1 ? $7_1 : 0.0;
      }
      $7_1 = $24 * 1.57e-07;
      label$22 : {
       if (($5_1 | 0) != 1) {
        $22_1 = $13_1 * $21_1;
        break label$22;
       }
       $1($14_1 + 1968 | 0, $26, $28, $6_1, $15_1);
       $13_1 = HEAPF64[10046];
       $21_1 = HEAPF64[10047];
       $22_1 = $13_1 * $21_1;
       $28 = HEAPF64[$14_1 + 1976 >> 3];
       $26 = HEAPF64[$14_1 + 1968 >> 3];
       $29 = ~~$13_1;
      }
      $30 = $29 << 3;
      $27 = HEAPF64[$30 + 80384 >> 3] + $1_1;
      $34 = HEAPF64[10048] + $0_1;
      $13_1 = $27 - $34;
      $31 = 1.0 / $7_1;
      $18_1 = $31 + $31;
      $15_1 = $22_1 / $18_1;
      $6_1 = $13_1 / $22_1 - $15_1;
      $7_1 = -$13_1 / $22_1 - $15_1;
      label$24 : {
       if (($29 | 0) < 2) {
        $24 = $22_1;
        $19 = $22_1;
        break label$24;
       }
       $5_1 = $29 - 1 | 0;
       $13_1 = 0.0;
       $12_1 = 80392;
       $24 = $22_1;
       $19 = $22_1;
       $15_1 = $22_1;
       while (1) {
        $17_1 = HEAPF64[$12_1 >> 3];
        $13_1 = $21_1 + $13_1;
        $23 = ($17_1 - $34) / $13_1 - $13_1 / $18_1;
        $16_1 = $6_1 < $23;
        $6_1 = $16_1 ? $23 : $6_1;
        $15_1 = $15_1 - $21_1;
        $17_1 = -($27 - $17_1) / $15_1 - $15_1 / $18_1;
        $20 = $7_1 < $17_1;
        $7_1 = $20 ? $17_1 : $7_1;
        $19 = $16_1 ? $13_1 : $19;
        $24 = $20 ? $15_1 : $24;
        $12_1 = $12_1 + 8 | 0;
        $5_1 = $5_1 - 1 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
      }
      wasm2js_memory_fill($14_1 + 1984 | 0, 0, 1960);
      $15_1 = 0.0;
      $13_1 = $1_1 * 15.0;
      $18_1 = $24 * .1;
      $18_1 = $22_1 - ($13_1 < $18_1 ? $13_1 : $18_1);
      $13_1 = $0_1 * 15.0;
      $17_1 = $19 * .1;
      $17_1 = $13_1 < $17_1 ? $13_1 : $17_1;
      $23 = $17_1 / $21_1;
      $13_1 = $18_1 / $21_1 - $23;
      if (!($13_1 < 2.0)) {
       HEAP32[$14_1 + 1976 >> 2] = 0;
       HEAP32[$14_1 + 1980 >> 2] = 1072693248;
       $12_1 = ~~(($13_1 + 8.0) * .1);
       $12_1 = ($12_1 | 0) > 4 ? $12_1 : 4;
       $33 = ($12_1 | 0) < 25 ? $12_1 : 25;
       $12_1 = Math_imul($33, 10);
       $27 = +($12_1 - 6 >>> 0);
       HEAPF64[$14_1 + 1968 >> 3] = $27;
       $32 = $12_1 - 5 | 0;
       $21_1 = $13_1 / $27;
       $13_1 = $23 - +Math_fround(Math_trunc($23) + 1.0);
       $5_1 = ~~$23;
       $20 = 0;
       while (1) {
        label$29 : {
         if (!($13_1 > 0.0)) {
          break label$29
         }
         $12_1 = $5_1;
         if (($29 | 0) <= ($12_1 + 1 | 0)) {
          break label$29
         }
         while (1) {
          $5_1 = $12_1 + 1 | 0;
          $13_1 = $13_1 + -1.0;
          if (!($13_1 > 0.0)) {
           break label$29
          }
          $16_1 = $12_1 + 2 | 0;
          $12_1 = $5_1;
          if (($16_1 | 0) < ($29 | 0)) {
           continue
          }
          break;
         };
        }
        $12_1 = $5_1 << 3;
        $15_1 = HEAPF64[$12_1 + 80392 >> 3];
        HEAPF64[(($14_1 + 1968 | 0) + ($20 << 3) | 0) + 16 >> 3] = ($15_1 - HEAPF64[$12_1 + 80384 >> 3]) * $13_1 + $15_1;
        $13_1 = $21_1 + $13_1;
        $20 = $20 + 1 | 0;
        if (($32 | 0) != ($20 | 0)) {
         continue
        }
        break;
       };
       $13($14_1 + 1968 | 0, 0.0, $27, $14_1 + 4016 | 0, $14_1 + 3952 | 0);
       $29 = $32 << 3 & -32;
       $13_1 = HEAPF64[$14_1 + 4016 >> 3];
       $15_1 = (HEAPF64[$14_1 + 3952 >> 3] - $13_1) / $27;
       $12_1 = 0;
       while (1) {
        $5_1 = $12_1 + $14_1 | 0;
        $16_1 = $12_1 + ($14_1 + 1968 | 0) | 0;
        HEAPF64[$5_1 >> 3] = HEAPF64[$16_1 + 16 >> 3] - $13_1;
        $13_1 = $15_1 + $13_1;
        HEAPF64[$5_1 + 8 >> 3] = HEAPF64[$16_1 + 24 >> 3] - $13_1;
        $13_1 = $15_1 + $13_1;
        HEAPF64[$5_1 + 16 >> 3] = HEAPF64[$16_1 + 32 >> 3] - $13_1;
        $13_1 = $15_1 + $13_1;
        HEAPF64[$5_1 + 24 >> 3] = HEAPF64[$16_1 + 40 >> 3] - $13_1;
        $13_1 = $15_1 + $13_1;
        $12_1 = $12_1 + 32 | 0;
        if (($12_1 | 0) != ($29 | 0)) {
         continue
        }
        break;
       };
       $5_1 = $32 & 3;
       $16_1 = $14_1 + 1984 | 0;
       while (1) {
        HEAPF64[$12_1 + $14_1 >> 3] = HEAPF64[$12_1 + $16_1 >> 3] - $13_1;
        $12_1 = $12_1 + 8 | 0;
        $13_1 = $15_1 + $13_1;
        $5_1 = $5_1 - 1 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
       $5_1 = (($33 << 3) + $14_1 | 0) - 8 | 0;
       $16_1 = $32 << 3;
       $20 = $16_1 + $14_1 | 0;
       $2($14_1, $5_1, $20);
       $29 = $32 - $33 << 3;
       $12_1 = $29 + $14_1 | 0;
       $13_1 = HEAPF64[$5_1 >> 3];
       if (($16_1 | 0) != ($29 | 0)) {
        $2($14_1, $12_1, $20)
       }
       $15_1 = ($13_1 - HEAPF64[$12_1 >> 3]) / ($8(($18_1 - $17_1) / -5.0e4) * -.8 + 1.0);
      }
      $12_1 = $30 + 80368 | 0;
      $27 = $19 + $24;
      label$34 : {
       if ($27 > $22_1 * 1.5) {
        $13(80368, $17_1, $18_1, $14_1 + 1968 | 0, $14_1);
        $21_1 = $0_1 + $14(HEAPF64[10048], HEAPF64[$14_1 + 1968 >> 3]);
        $13_1 = $21_1 + $21_1;
        $17_1 = Math_sqrt($31 * $13_1);
        $19 = $17_1 * $8(Math_sqrt($15_1 / ($21_1 > 5.0 ? $21_1 : 5.0)) * -.07);
        $18_1 = $1_1 + $14(HEAPF64[$12_1 + 16 >> 3], HEAPF64[$14_1 >> 3]);
        $6_1 = $18_1 + $18_1;
        $23 = Math_sqrt($31 * $6_1);
        $24 = $23 * $8(Math_sqrt($15_1 / ($18_1 > 5.0 ? $18_1 : 5.0)) * -.07);
        $27 = $19 + $24;
        if ($27 <= $22_1) {
         $13_1 = $22_1 / $27;
         $13_1 = $13_1 * $13_1;
         $18_1 = $13_1 * $18_1;
         $7_1 = $8(Math_sqrt($15_1 / ($18_1 > 5.0 ? $18_1 : 5.0)) * -.07);
         $21_1 = $13_1 * $21_1;
         $13_1 = $21_1 + $21_1;
         $17_1 = Math_sqrt($31 * $13_1);
         $19 = $17_1 * $8(Math_sqrt($15_1 / ($21_1 > 5.0 ? $21_1 : 5.0)) * -.07);
         $6_1 = $18_1 + $18_1;
         $23 = Math_sqrt($31 * $6_1);
         $24 = $7_1 * $23;
         $27 = $19 + $24;
        }
        $34 = $15_1 * .65;
        $7_1 = ($34 * ($23 / $24 + -1.0) - $6_1) / $23;
        $6_1 = ($34 * ($17_1 / $19 + -1.0) - $13_1) / $17_1;
        break label$34;
       }
       $13(80368, $17_1, $19 * .9, $14_1 + 1968 | 0, $14_1 + 4016 | 0);
       $13_1 = $14(HEAPF64[10048], HEAPF64[$14_1 + 1968 >> 3]);
       $13(80368, $24 * -.9 + $22_1, $18_1, $14_1 + 4016 | 0, $14_1);
       $21_1 = $0_1 + $13_1;
       $17_1 = Math_sqrt($31 * ($21_1 + $21_1));
       $18_1 = $1_1 + $14(HEAPF64[$12_1 + 16 >> 3], HEAPF64[$14_1 >> 3]);
       $23 = Math_sqrt($31 * ($18_1 + $18_1));
      }
      $12_1 = Math_abs($6_1) > .2 ? $25_1 | 128 : $25_1;
      $12_1 = Math_abs($7_1) > .2 ? $12_1 | 256 : $12_1;
      $12_1 = $17_1 * .1 > $19 ? $12_1 | 512 : $12_1;
      $12_1 = $23 * .1 > $24 ? $12_1 | 1024 : $12_1;
      $12_1 = $17_1 * 3.0 < $19 ? $12_1 | 2048 : $12_1;
      $25_1 = $23 * 3.0 < $24 ? $12_1 | 4096 : $12_1;
      $13_1 = 0.0;
      if ($3_1 < 150.0) {
       $12_1 = 1021;
       $15_1 = 0.0;
       break label$3;
      }
      if ($3_1 > 400.0) {
       $12_1 = 1022;
       $15_1 = 0.0;
       break label$3;
      }
      $25_1 = $3_1 < 250.0 ? $25_1 | 16384 : $25_1;
      $12_1 = 1016;
      label$39 : {
       if ($31 < 4.0e6) {
        break label$39
       }
       if ($31 > 13333333.0) {
        break label$39
       }
       if ($26 <= Math_abs($28)) {
        $12_1 = 1013;
        $15_1 = 0.0;
        break label$3;
       }
       $12_1 = Math_abs($21_1 - $18_1) / .2 > $22_1 ? $25_1 | 32 : $25_1;
       $12_1 = $22_1 < 1.0e3 ? $12_1 | 64 : $12_1;
       $25_1 = $12_1 | 8;
       $5_1 = $22_1 > 1.0e6;
       $13_1 = $17_1 + $23;
       $34 = $5($31 * $31 / $4_1, .3333333333333333);
       $17_1 = $34 * 5.0 + $27;
       $17_1 = $13_1 > $17_1 ? $13_1 : $17_1;
       $23 = $6_1 + $7_1;
       $35 = -$27 / $31;
       $23 = -($23 > $35 ? $23 : $35);
       $35 = $3($17_1, $19, $24, $21_1, $18_1, $26, $28, $31, $15_1, $0_1, $1_1, $23, $13_1, $4_1);
       $36 = $34 * 10.0 + $17_1;
       $1_1 = ($3($36, $19, $24, $21_1, $18_1, $26, $28, $31, $15_1, $0_1, $1_1, $23, $13_1, $4_1) - $35) / ($36 - $17_1);
       $0_1 = $35 - $1_1 * $17_1;
       label$416 : {
        if ($13_1 > $22_1) {
         $3_1 = $4_1 * .04 * $21_1 * $18_1;
         $7_1 = $13_1 * $1_1 + $0_1;
         label$43 : {
          if ($0_1 >= 0.0) {
           $6_1 = $27 * .5;
           $3_1 = $3_1 < $6_1 ? $3_1 : $6_1;
           $6_1 = ($27 - $3_1) * .25 + $3_1;
           break label$43;
          }
          $6_1 = -$0_1 / $1_1;
          $24 = $27 * .25;
          $6_1 = $6_1 > $24 ? $6_1 : $24;
         }
         $24 = $10($6_1, $21_1, $18_1, $26, $28, $15_1, $1_1, $0_1, $13_1, $4_1);
         label$45 : {
          label$46 : {
           label$47 : {
            if (!($3_1 < $6_1)) {
             break label$47
            }
            $19 = $10($3_1, $21_1, $18_1, $26, $28, $15_1, $1_1, $0_1, $13_1, $4_1);
            $17_1 = $7($13_1 / $3_1);
            $16_1 = $0_1 > 0.0;
            $23 = $13_1 - $3_1;
            $27 = $6_1 - $3_1;
            $34 = $7_1 - $19;
            $3_1 = ($23 * ($24 - $19) - $27 * $34) / ($23 * $7($6_1 / $3_1) - $27 * $17_1);
            $3_1 = $3_1 < 0.0 ? 0.0 : $3_1;
            if (!($16_1 | $3_1 > 0.0)) {
             break label$47
            }
            $0_1 = ($34 - $3_1 * $17_1) / $23;
            if (!($0_1 < 0.0)) {
             break label$45
            }
            $0_1 = 0.0;
            $3_1 = ($7_1 > $19 ? $34 : 0.0) / $17_1;
            if ($3_1 == 0.0) {
             break label$46
            }
            break label$45;
           }
           $3_1 = 0.0;
           $0_1 = ($7_1 > $24 ? $7_1 - $24 : 0.0) / ($13_1 - $6_1);
           if ($0_1 != 0.0) {
            break label$45
           }
          }
          $0_1 = $1_1;
         }
         $1_1 = $7($13_1);
         $7_1 = $3_1 * $7($22_1) + ($0_1 * $22_1 + ($7_1 - $0_1 * $13_1 - $3_1 * $1_1));
         $0_1 = 1.0;
         break label$416;
        }
        HEAP32[$14_1 + 1968 >> 2] = 0;
        HEAP32[$14_1 + 1972 >> 2] = -1074790400;
        $35 = $15($27 + 4.0e5, $6_1, $7_1, $19, $24, $21_1, $18_1, $31, $3_1, $4_1, $23, $14_1 + 1968 | 0);
        $26 = 1.0e7;
        $17_1 = $1_1;
        $28 = $0_1;
        $36 = $27 + 2.0e5;
        $3_1 = $15($36, $6_1, $7_1, $19, $24, $21_1, $18_1, $31, $3_1, $4_1, $23, $14_1 + 1968 | 0);
        if ($3_1 < 1.0e3) {
         $17_1 = ($35 - $3_1) / 2.0e5;
         $6_1 = $1_1 - $17_1;
         $7_1 = $34 * 1.088 * $7($4_1) + $27;
         $13_1 = $7_1 < $13_1 ? $13_1 : $7_1;
         $3_1 = ($3_1 - $0_1 - $17_1 * $36) / $6_1;
         $26 = $3_1 < $13_1 ? $13_1 : $3_1;
         $28 = $6_1 * $26 + $0_1;
        }
        $16_1 = $22_1 > $26;
        $7_1 = $16_1 ? $17_1 * $22_1 + $28 : $1_1 * $22_1 + $0_1;
        $0_1 = $16_1 ? 3.0 : 2.0;
       }
       $12_1 = $5_1 ? $25_1 : $12_1;
       HEAP32[$14_1 + 2016 >> 2] = 0;
       HEAP32[$14_1 + 2020 >> 2] = 0;
       HEAP32[$14_1 + 2008 >> 2] = 0;
       HEAP32[$14_1 + 2012 >> 2] = 0;
       HEAP32[$14_1 + 1992 >> 2] = 0;
       HEAP32[$14_1 + 1996 >> 2] = 0;
       HEAP32[$14_1 + 1984 >> 2] = 0;
       HEAP32[$14_1 + 1988 >> 2] = 0;
       HEAP32[$14_1 + 1976 >> 2] = 0;
       HEAP32[$14_1 + 1980 >> 2] = 0;
       HEAP32[$14_1 + 1968 >> 2] = 0;
       HEAP32[$14_1 + 1972 >> 2] = 0;
       HEAP32[$14_1 + 2e3 >> 2] = 0;
       HEAP32[$14_1 + 2004 >> 2] = 1070596096;
       HEAP32[$14_1 + 48 >> 2] = 0;
       HEAP32[$14_1 + 52 >> 2] = 0;
       HEAP32[$14_1 + 40 >> 2] = 0;
       HEAP32[$14_1 + 44 >> 2] = 0;
       HEAP32[$14_1 + 24 >> 2] = 0;
       HEAP32[$14_1 + 28 >> 2] = 0;
       HEAP32[$14_1 + 16 >> 2] = 0;
       HEAP32[$14_1 + 20 >> 2] = 0;
       HEAP32[$14_1 + 8 >> 2] = 0;
       HEAP32[$14_1 + 12 >> 2] = 0;
       HEAP32[$14_1 >> 2] = 0;
       HEAP32[$14_1 + 4 >> 2] = 0;
       HEAP32[$14_1 + 32 >> 2] = -2061584302;
       HEAP32[$14_1 + 36 >> 2] = 1073500651;
       HEAP32[$14_1 + 4064 >> 2] = 0;
       HEAP32[$14_1 + 4068 >> 2] = 0;
       HEAP32[$14_1 + 4056 >> 2] = 0;
       HEAP32[$14_1 + 4060 >> 2] = 0;
       HEAP32[$14_1 + 4032 >> 2] = 0;
       HEAP32[$14_1 + 4036 >> 2] = 0;
       HEAP32[$14_1 + 4016 >> 2] = 0;
       HEAP32[$14_1 + 4020 >> 2] = 0;
       HEAP32[$14_1 + 4048 >> 2] = 1030792151;
       HEAP32[$14_1 + 4052 >> 2] = 1070847754;
       HEAP32[$14_1 + 4040 >> 2] = -2061584302;
       HEAP32[$14_1 + 4044 >> 2] = 1070092779;
       HEAP32[$14_1 + 4024 >> 2] = 1030792151;
       HEAP32[$14_1 + 4028 >> 2] = 1070847754;
       HEAP32[$14_1 + 4e3 >> 2] = 0;
       HEAP32[$14_1 + 4004 >> 2] = 0;
       HEAP32[$14_1 + 3992 >> 2] = 0;
       HEAP32[$14_1 + 3996 >> 2] = 0;
       HEAP32[$14_1 + 3968 >> 2] = 0;
       HEAP32[$14_1 + 3972 >> 2] = 0;
       HEAP32[$14_1 + 3952 >> 2] = 0;
       HEAP32[$14_1 + 3956 >> 2] = 0;
       HEAP32[$14_1 + 3984 >> 2] = 0;
       HEAP32[$14_1 + 3988 >> 2] = 1073741824;
       HEAP32[$14_1 + 3976 >> 2] = 171798692;
       HEAP32[$14_1 + 3980 >> 2] = 1073521623;
       HEAP32[$14_1 + 3960 >> 2] = 0;
       HEAP32[$14_1 + 3964 >> 2] = 1073741824;
       $1_1 = $11_1 / 100.0;
       $16_1 = $1_1 > .5;
       $1_1 = Math_sqrt($7($16_1 ? 1.0 - $1_1 : $1_1) * -2.0);
       $3_1 = $1_1 - ($1_1 * ($1_1 * .010328 + .802853) + 2.515516) / ($1_1 * ($1_1 * ($1_1 * .001308 + .189269) + 1.432788) + 1.0);
       $1_1 = $10_1 / 100.0;
       $30 = $1_1 > .5;
       $23 = $7($30 ? 1.0 - $1_1 : $1_1);
       $1_1 = $9_1 / 100.0;
       $32 = $1_1 > .5;
       $17_1 = $7($32 ? 1.0 - $1_1 : $1_1);
       $24 = $4($4_1);
       $19 = $4($22_1 / 1.0e3);
       $11_1 = $4_1 / 47.7;
       $1_1 = $5(5757.0e11 / $11_1, .3333333333333333) + (Math_sqrt($21_1 * 18.0e6) + Math_sqrt($18_1 * 18.0e6));
       label$50 : {
        if ($22_1 < $1_1) {
         $13_1 = $22_1 * 13.0e4 / $1_1;
         break label$50;
        }
        $13_1 = $22_1 + 13.0e4 - $1_1;
       }
       $29 = $12_1 | 16;
       $20 = $22_1 > 2.0e6;
       $1_1 = -$3_1;
       $5_1 = $2_1 - 1 | 0;
       $2_1 = ($8_1 | 0) > 19;
       $25_1 = $2_1 ? $8_1 - 20 | 0 : $8_1;
       $10_1 = 0.0;
       if (!$2_1) {
        $4_1 = $8($13_1 / -1.0e5) * 3.0 + 5.0;
        $10_1 = $4_1 * $4_1;
       }
       $8_1 = $20 ? $29 : $12_1;
       $12_1 = $5_1 << 3;
       $4_1 = ($13_1 - HEAPF64[$12_1 + 65800 >> 3]) / HEAPF64[$12_1 + 65856 >> 3];
       $21_1 = HEAPF64[$12_1 + 65688 >> 3] / ($4_1 * $4_1 + 1.0);
       $18_1 = HEAPF64[$12_1 + 65632 >> 3];
       $9_1 = $13_1 / HEAPF64[$12_1 + 65744 >> 3];
       $4_1 = $16_1 ? $1_1 : $3_1;
       $6_1 = $4_1;
       $1_1 = $6_1;
       $12_1 = ($25_1 | 0) > 9;
       $2_1 = $12_1 ? $25_1 - 10 | 0 : $25_1;
       label$53 : {
        if (!$2_1) {
         break label$53
        }
        $1_1 = Math_sqrt($17_1 * -2.0);
        $1_1 = $1_1 - ($1_1 * ($1_1 * .010328 + .802853) + 2.515516) / ($1_1 * ($1_1 * ($1_1 * .001308 + .189269) + 1.432788) + 1.0);
        $1_1 = $32 ? -$1_1 : $1_1;
        $6_1 = $4_1;
        label$54 : {
         switch ($2_1 - 1 | 0) {
         case 1:
          $6_1 = $1_1;
          break label$53;
         case 0:
          break label$53;
         default:
          break label$54;
         };
        }
        $6_1 = Math_sqrt($23 * -2.0);
        $6_1 = $6_1 - ($6_1 * ($6_1 * .010328 + .802853) + 2.515516) / ($6_1 * ($6_1 * ($6_1 * .001308 + .189269) + 1.432788) + 1.0);
        $6_1 = $30 ? -$6_1 : $6_1;
       }
       $21_1 = $18_1 + $21_1;
       $9_1 = $9_1 * $9_1;
       $25_1 = $8_1 | 8192;
       $16_1 = Math_abs($3_1) > 3.1;
       $18_1 = Math_abs($6_1);
       $3_1 = 0.0;
       if (!$12_1) {
        $28 = $11_1 * 10.0;
        $3_1 = $15_1 * ($8($22_1 / -5.0e4) * -.8 + 1.0);
        $3_1 = $28 * $3_1 / ($11_1 * $3_1 + 13.0);
       }
       $24 = $24 * 20.0;
       $8_1 = $16_1 ? $25_1 : $8_1;
       $16_1 = $18_1 > 3.1;
       $18_1 = Math_abs($1_1);
       $29 = $7_1 > 0.0;
       $21_1 = $9_1 * $21_1;
       $9_1 = $9_1 + 1.0;
       $12_1 = $5_1 << 3;
       $23 = HEAPF64[$12_1 + ($14_1 + 3952 | 0) >> 3];
       $17_1 = $7($11_1 * .133);
       $11_1 = $6_1 * $3_1;
       label$57 : {
        if ($1_1 < 0.0) {
         $6_1 = $17_1 * HEAPF64[$12_1 + $14_1 >> 3];
         $22_1 = HEAPF64[$12_1 + 66688 >> 3] + HEAPF64[$12_1 + ($14_1 + 1968 | 0) >> 3] / ($6_1 * $6_1 + 1.0);
         $6_1 = $13_1 / HEAPF64[$12_1 + 66048 >> 3];
         $6_1 = $6_1 * $6_1;
         $13_1 = ($13_1 - HEAPF64[$12_1 + 66112 >> 3]) / HEAPF64[$12_1 + 66176 >> 3];
         $13_1 = $22_1 * ($6_1 * (HEAPF64[$12_1 + 65920 >> 3] + HEAPF64[$12_1 + 65984 >> 3] / ($13_1 * $13_1 + 1.0)) / ($6_1 + 1.0));
         break label$57;
        }
        $6_1 = $17_1 * $23;
        $22_1 = HEAPF64[$12_1 + 66752 >> 3] + HEAPF64[$12_1 + ($14_1 + 4016 | 0) >> 3] / ($6_1 * $6_1 + 1.0);
        $6_1 = $13_1 / HEAPF64[$12_1 + 66368 >> 3];
        $6_1 = $6_1 * $6_1;
        $13_1 = ($13_1 - HEAPF64[$12_1 + 66432 >> 3]) / HEAPF64[$12_1 + 66496 >> 3];
        $13_1 = $22_1 * ($6_1 * (HEAPF64[$12_1 + 66240 >> 3] + HEAPF64[$12_1 + 66304 >> 3] / ($13_1 * $13_1 + 1.0)) / ($6_1 + 1.0));
        $6_1 = HEAPF64[$12_1 + 66624 >> 3];
        if ($6_1 >= $1_1) {
         break label$57
        }
        $17_1 = HEAPF64[$12_1 + 66560 >> 3] * $13_1;
        $13_1 = $17_1 + $6_1 * ($13_1 - $17_1) / $1_1;
       }
       $24 = $24 + 32.45;
       $19 = $19 * 20.0;
       $12_1 = $16_1 ? $25_1 : $8_1;
       $5_1 = $18_1 > 3.1;
       $18_1 = $29 ? $7_1 : 0.0;
       $9_1 = $21_1 / $9_1;
       $7_1 = $4_1 * $4_1;
       $6_1 = $1_1 * $13_1;
       $7_1 = $11_1 * $11_1 / ($7_1 + 24.0) + ($10_1 + $6_1 * $6_1 / ($7_1 + 7.8));
       label$59 : {
        if (!$2_1) {
         $7_1 = $3_1 * $3_1 + $13_1 * $13_1 + $7_1;
         $6_1 = 0.0;
         break label$59;
        }
        label$61 : {
         switch ($2_1 - 1 | 0) {
         case 0:
          $7_1 = $3_1 * $3_1 + $7_1;
          break label$59;
         case 1:
          $6_1 = $1_1 * Math_sqrt($3_1 * $3_1 + $13_1 * $13_1);
          break label$59;
         default:
          break label$61;
         };
        }
        $6_1 = $11_1 + $6_1;
       }
       $25_1 = $5_1 ? $25_1 : $12_1;
       $12_1 = ($25_1 | 0) != 0;
       $13_1 = $19 + $24;
       $1_1 = $18_1 - $9_1 - $6_1 - $4_1 * Math_sqrt($7_1);
       if ($1_1 < 0.0) {
        $1_1 = $1_1 * (29.0 - $1_1) / ($1_1 * -10.0 + 29.0)
       }
       $1_1 = $13_1 + $1_1;
       break label$2;
      }
      $15_1 = 0.0;
      break label$3;
     }
     $13_1 = 0.0;
    }
    $0_1 = 0.0;
    $1_1 = 0.0;
   }
   HEAPF64[42822] = $15_1;
   HEAPF64[42820] = $0_1;
   HEAPF64[42819] = $13_1;
   HEAPF64[42818] = $1_1;
   HEAPF64[42821] = $25_1 >>> 0;
  }
  global$0 = $14_1 + 4080 | 0;
  return $12_1 | 0;
 }

 function $21($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0;
  wasm2js_scratch_store_f64(+$0_1);
  $5_1 = wasm2js_scratch_load_i32(1) | 0;
  $6_1 = wasm2js_scratch_load_i32(0) | 0;
  $4_1 = $6_1;
  $3_1 = 32;
  $1_1 = $3_1 & 31;
  if (($3_1 & 63) >>> 0 >= 32) {
   $4_1 = $5_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $5_1) << 32 - $1_1 | $4_1 >>> $1_1
  }
  $1_1 = $4_1 & 2147483647;
  label$1 : {
   if ($1_1 >>> 0 >= 1141899264) {
    if ($0_1 != $0_1) {
     break label$1
    }
    wasm2js_scratch_store_f64(1.5707963267948966);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $1_1 = wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $5_1 & 2147483647;
    wasm2js_scratch_store_f64(+$0_1);
    $4_1 = wasm2js_scratch_load_i32(1) | 0;
    $6_1 = wasm2js_scratch_load_i32(0) & 0;
    $5_1 = $4_1 & -2147483648 | $3_1;
    wasm2js_scratch_store_i32(0, $1_1 | $6_1);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    return +wasm2js_scratch_load_f64();
   }
   label$3 : {
    if ($1_1 >>> 0 <= 1071382527) {
     $3_1 = -1;
     if ($1_1 >>> 0 >= 1044381696) {
      break label$3
     }
     break label$1;
    }
    $0_1 = Math_abs($0_1);
    if ($1_1 >>> 0 <= 1072889855) {
     if ($1_1 >>> 0 <= 1072037887) {
      $0_1 = ($0_1 + $0_1 + -1.0) / ($0_1 + 2.0);
      $3_1 = 0;
      break label$3;
     }
     $0_1 = ($0_1 + -1.0) / ($0_1 + 1.0);
     $3_1 = 1;
     break label$3;
    }
    if ($1_1 >>> 0 <= 1073971199) {
     $0_1 = ($0_1 + -1.5) / ($0_1 * 1.5 + 1.0);
     $3_1 = 2;
     break label$3;
    }
    $0_1 = -1.0 / $0_1;
    $3_1 = 3;
   }
   $7_1 = $0_1 * $0_1;
   $2_1 = $7_1 * $7_1;
   $8_1 = $2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * -.036531572744216916 + -.058335701337905735) + -.0769187620504483) + -.11111110405462356) + -.19999999999876483);
   $2_1 = $7_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * .016285820115365782 + .049768779946159324) + .06661073137387531) + .09090887133436507) + .14285714272503466) + .3333333333333293);
   if ($1_1 >>> 0 <= 1071382527) {
    return $0_1 - $0_1 * ($8_1 + $2_1)
   }
   $1_1 = $3_1 << 3;
   $0_1 = HEAPF64[$1_1 + 66816 >> 3] - ($0_1 * ($8_1 + $2_1) - HEAPF64[$1_1 + 66848 >> 3] - $0_1);
   $4_1 = 0;
   $0_1 = ($4_1 | 0) >= ($5_1 | 0) & 0 | ($5_1 | 0) < ($4_1 | 0) ? -$0_1 : $0_1;
  }
  return $0_1;
 }

 function $22($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0.0, $19 = 0, $20 = 0, $21_1 = 0, $22_1 = 0, $23 = 0, $24 = 0, $25_1 = 0, $26 = 0, $27 = 0, $28 = 0, $29 = 0, $30 = 0, $31 = 0, $32 = 0, $33 = 0, $34 = 0, $35 = 0, $36 = 0, $37 = 0, $38 = 0, $39 = 0, $40 = 0, $41 = 0, $42 = 0, $43 = 0, $44 = 0, $45 = 0, $46 = 0;
  $16_1 = global$0 - 48 | 0;
  global$0 = $16_1;
  wasm2js_scratch_store_f64(+$0_1);
  $4_1 = wasm2js_scratch_load_i32(1) | 0;
  $3_1 = wasm2js_scratch_load_i32(0) | 0;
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
        $6_1 = $0_1 + -6.077100506506192e-11;
        HEAPF64[$1_1 >> 3] = $6_1;
        HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + -6.077100506506192e-11;
        $2_1 = 1;
        break label$1;
       }
       $0_1 = $0_1 + 1.5707963267341256;
       $6_1 = $0_1 + 6.077100506506192e-11;
       HEAPF64[$1_1 >> 3] = $6_1;
       HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + 6.077100506506192e-11;
       $2_1 = -1;
       break label$1;
      }
      if (($21_1 | 0) >= 0) {
       $0_1 = $0_1 + -3.1415926534682512;
       $6_1 = $0_1 + -1.2154201013012384e-10;
       HEAPF64[$1_1 >> 3] = $6_1;
       HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + -1.2154201013012384e-10;
       $2_1 = 2;
       break label$1;
      }
      $0_1 = $0_1 + 3.1415926534682512;
      $6_1 = $0_1 + 1.2154201013012384e-10;
      HEAPF64[$1_1 >> 3] = $6_1;
      HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + 1.2154201013012384e-10;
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
        $6_1 = $0_1 + -1.8231301519518578e-10;
        HEAPF64[$1_1 >> 3] = $6_1;
        HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + -1.8231301519518578e-10;
        $2_1 = 3;
        break label$1;
       }
       $0_1 = $0_1 + 4.712388980202377;
       $6_1 = $0_1 + 1.8231301519518578e-10;
       HEAPF64[$1_1 >> 3] = $6_1;
       HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + 1.8231301519518578e-10;
       $2_1 = -3;
       break label$1;
      }
      if (($4_1 | 0) == 1075388923) {
       break label$3
      }
      if (($21_1 | 0) >= 0) {
       $0_1 = $0_1 + -6.2831853069365025;
       $6_1 = $0_1 + -2.430840202602477e-10;
       HEAPF64[$1_1 >> 3] = $6_1;
       HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + -2.430840202602477e-10;
       $2_1 = 4;
       break label$1;
      }
      $0_1 = $0_1 + 6.2831853069365025;
      $6_1 = $0_1 + 2.430840202602477e-10;
      HEAPF64[$1_1 >> 3] = $6_1;
      HEAPF64[$1_1 + 8 >> 3] = $0_1 - $6_1 + 2.430840202602477e-10;
      $2_1 = -4;
      break label$1;
     }
     if ($4_1 >>> 0 > 1094263290) {
      break label$2
     }
    }
    $6_1 = $0_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
    $14_1 = $0_1 + $6_1 * -1.5707963267341256;
    $18_1 = $6_1 * 6.077100506506192e-11;
    $0_1 = $14_1 - $18_1;
    HEAPF64[$1_1 >> 3] = $0_1;
    $2_1 = $4_1 >>> 20 | 0;
    wasm2js_scratch_store_f64(+$0_1);
    $15_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    label$12 : {
     if (($2_1 - ($15_1 >>> 20 & 2047) | 0) < 17) {
      break label$12
     }
     $18_1 = $14_1;
     $0_1 = $6_1 * 6.077100506303966e-11;
     $14_1 = $14_1 - $0_1;
     $18_1 = $6_1 * 2.0222662487959506e-21 - ($18_1 - $14_1 - $0_1);
     $0_1 = $14_1 - $18_1;
     HEAPF64[$1_1 >> 3] = $0_1;
     $4_1 = $2_1;
     wasm2js_scratch_store_f64(+$0_1);
     $2_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     if (($4_1 - ($2_1 >>> 20 & 2047) | 0) < 50) {
      break label$12
     }
     $18_1 = $14_1;
     $0_1 = $6_1 * 2.0222662487111665e-21;
     $14_1 = $14_1 - $0_1;
     $18_1 = $6_1 * 8.4784276603689e-32 - ($18_1 - $14_1 - $0_1);
     $0_1 = $14_1 - $18_1;
     HEAPF64[$1_1 >> 3] = $0_1;
    }
    $2_1 = ~~$6_1;
    HEAPF64[$1_1 + 8 >> 3] = $14_1 - $0_1 - $18_1;
    break label$1;
   }
   if ($4_1 >>> 0 >= 2146435072) {
    $0_1 = $0_1 - $0_1;
    HEAPF64[$1_1 >> 3] = $0_1;
    HEAPF64[$1_1 + 8 >> 3] = $0_1;
    $2_1 = 0;
    break label$1;
   }
   $2_1 = $21_1 & 1048575 | 1096810496;
   wasm2js_scratch_store_i32(0, $3_1 | 0);
   wasm2js_scratch_store_i32(1, $2_1 | 0);
   $0_1 = +wasm2js_scratch_load_f64();
   $6_1 = +(~~$0_1 | 0);
   HEAPF64[$16_1 + 16 >> 3] = $6_1;
   $0_1 = ($0_1 - $6_1) * 16777216.0;
   $6_1 = +(~~$0_1 | 0);
   HEAPF64[$16_1 + 24 >> 3] = $6_1;
   HEAPF64[$16_1 + 32 >> 3] = ($0_1 - $6_1) * 16777216.0;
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
   __inlined_func$23 : {
    $24 = $16_1 + 16 | 0;
    $3_1 = 0;
    $7_1 = global$0 - 560 | 0;
    global$0 = $7_1;
    $2_1 = ($4_1 >>> 20 | 0) - 1046 | 0;
    $5_1 = ($2_1 - 3 | 0) / 24 | 0;
    $10_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    $12_1 = Math_imul($10_1, -24) + $2_1 | 0;
    $17_1 = HEAP32[16737];
    $11_1 = $15_1 + 1 | 0;
    $23 = $11_1 - 1 | 0;
    $2_1 = $17_1 + $23 | 0;
    label$10 : {
     if (($2_1 | 0) < 0) {
      break label$10
     }
     if ($2_1) {
      $2_1 = $11_1 + $17_1 | 0;
      $20 = $2_1 & 1;
      $5_1 = (($10_1 << 2) - ($11_1 << 2) | 0) + 66964 | 0;
      $4_1 = $10_1 - $11_1 | 0;
      $8_1 = $2_1 & -2;
      $13_1 = ($11_1 - $10_1 | 0) - 2 | 0;
      $2_1 = $7_1 + 320 | 0;
      while (1) {
       $15_1 = $2_1 + 8 | 0;
       label$5 : {
        label$6 : {
         if ((($3_1 + $4_1 | 0) + 1 | 0) >= 0) {
          HEAPF64[$2_1 >> 3] = HEAP32[$5_1 >> 2];
          break label$6;
         }
         HEAP32[$2_1 >> 2] = 0;
         HEAP32[$2_1 + 4 >> 2] = 0;
         $0_1 = 0.0;
         if (($3_1 | 0) != ($13_1 | 0)) {
          break label$5
         }
        }
        $0_1 = +HEAP32[$5_1 + 4 >> 2];
       }
       HEAPF64[$15_1 >> 3] = $0_1;
       $2_1 = $2_1 + 16 | 0;
       $5_1 = $5_1 + 8 | 0;
       $3_1 = $3_1 + 2 | 0;
       if (($3_1 | 0) != ($8_1 | 0)) {
        continue
       }
       break;
      };
      if (!$20) {
       break label$10
      }
      $2_1 = ($3_1 + $4_1 | 0) + 1 | 0;
     } else {
      $2_1 = $10_1 - $23 | 0
     }
     if (($2_1 | 0) < 0) {
      $0_1 = 0.0
     } else {
      $0_1 = +HEAP32[($2_1 << 2) + 66960 >> 2]
     }
     HEAPF64[($7_1 + 320 | 0) + ($3_1 << 3) >> 3] = $0_1;
    }
    $9_1 = $12_1 - 24 | 0;
    $2_1 = 0;
    $13_1 = ($17_1 | 0) > 0 ? $17_1 : 0;
    $15_1 = $11_1 & 2147483646;
    $27 = $11_1 & 1;
    $8_1 = ($7_1 + ($11_1 << 3) | 0) + 304 | 0;
    while (1) {
     $4_1 = $2_1;
     label$11 : {
      if (($11_1 | 0) <= 0) {
       $0_1 = 0.0;
       break label$11;
      }
      label$13 : {
       if (!$23) {
        $2_1 = 0;
        $0_1 = 0.0;
        break label$13;
       }
       $0_1 = 0.0;
       $2_1 = $24;
       $3_1 = $8_1;
       $5_1 = $15_1;
       while (1) {
        $0_1 = HEAPF64[$2_1 + 8 >> 3] * HEAPF64[$3_1 >> 3] + (HEAPF64[$2_1 >> 3] * HEAPF64[$3_1 + 8 >> 3] + $0_1);
        $2_1 = $2_1 + 16 | 0;
        $3_1 = $3_1 - 16 | 0;
        $5_1 = $5_1 - 2 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
       $2_1 = $15_1;
       if (!$27) {
        break label$11
       }
      }
      $0_1 = HEAPF64[($2_1 << 3) + $24 >> 3] * HEAPF64[($7_1 + 320 | 0) + (($4_1 + $23 | 0) - $2_1 << 3) >> 3] + $0_1;
     }
     HEAPF64[($4_1 << 3) + $7_1 >> 3] = $0_1;
     $8_1 = $8_1 + 8 | 0;
     $2_1 = $4_1 + 1 | 0;
     if (($4_1 | 0) != ($13_1 | 0)) {
      continue
     }
     break;
    };
    $25_1 = ($12_1 | 0) > 2070;
    $28 = $25_1 ? ($9_1 >>> 0 < 3069 ? $9_1 : 3069) - 2046 | 0 : $12_1 - 1047 | 0;
    $26 = ($12_1 | 0) < -1967;
    $29 = $26 ? ($9_1 >>> 0 > 4294964336 ? $9_1 : -2960) + 1938 | 0 : $12_1 + 945 | 0;
    $36 = 47 - $12_1 | 0;
    $30 = 48 - $12_1 | 0;
    $31 = $7_1 + 476 | 0;
    $37 = $31 + ($17_1 << 2) | 0;
    $20 = ($10_1 << 2) + 66960 | 0;
    $38 = $7_1 + 312 | 0;
    $39 = $7_1 + 464 | 0;
    $40 = $7_1 + 480 | 4;
    $41 = $7_1 - 16 | 0;
    $42 = ($12_1 | 0) < 1048;
    $32 = ($12_1 | 0) < 25;
    $43 = $9_1 - 1 | 0;
    $33 = ($12_1 | 0) < -998;
    $34 = ($12_1 | 0) > 1047;
    $14_1 = $34 ? ($25_1 ? infinity : 8988465674311579538646525.0e283) : $33 ? ($26 ? 0.0 : 2.004168360008973e-292) : 1.0;
    $44 = ($12_1 | 0) > -999;
    $4_1 = $17_1;
    while (1) {
     $2_1 = $4_1 << 3;
     $0_1 = HEAPF64[$2_1 + $7_1 >> 3];
     label$17 : {
      if (($4_1 | 0) <= 0) {
       break label$17
      }
      $13_1 = 1;
      $5_1 = 0;
      if (($4_1 | 0) != 1) {
       $10_1 = $4_1 & 1;
       $13_1 = $4_1 & -2147483647;
       $8_1 = $4_1 & 2147483646;
       $2_1 = $2_1 + $41 | 0;
       $3_1 = $7_1 + 480 | 0;
       while (1) {
        $6_1 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
        HEAP32[$3_1 >> 2] = ~~($6_1 * -16777216.0 + $0_1);
        $0_1 = HEAPF64[$2_1 + 8 >> 3] + $6_1;
        $6_1 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
        HEAP32[$3_1 + 4 >> 2] = ~~($6_1 * -16777216.0 + $0_1);
        $0_1 = HEAPF64[$2_1 >> 3] + $6_1;
        $3_1 = $3_1 + 8 | 0;
        $2_1 = $2_1 - 16 | 0;
        $5_1 = $5_1 + 2 | 0;
        if (($5_1 | 0) != ($8_1 | 0)) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break label$17
       }
      }
      $6_1 = +(~~($0_1 * 5.9604644775390625e-08) | 0);
      HEAP32[($7_1 + 480 | 0) + ($5_1 << 2) >> 2] = ~~($6_1 * -16777216.0 + $0_1);
      $0_1 = HEAPF64[(($13_1 << 3) + $7_1 | 0) - 8 >> 3] + $6_1;
     }
     label$20 : {
      if (!$42) {
       $0_1 = $0_1 * 8988465674311579538646525.0e283;
       $0_1 = $25_1 ? $0_1 * 8988465674311579538646525.0e283 : $0_1;
       $2_1 = $28;
       break label$20;
      }
      $2_1 = $9_1;
      if ($44) {
       break label$20
      }
      $0_1 = $0_1 * 2.004168360008973e-292;
      $0_1 = $26 ? $0_1 * 2.004168360008973e-292 : $0_1;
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
         if (!$32) {
          $2_1 = ($7_1 + ($4_1 << 2) | 0) + 476 | 0;
          $5_1 = $2_1;
          $2_1 = HEAP32[$2_1 >> 2];
          $3_1 = $2_1;
          $2_1 = $2_1 >> $30;
          $3_1 = $3_1 - ($2_1 << $30) | 0;
          HEAP32[$5_1 >> 2] = $3_1;
          $22_1 = $2_1 + $22_1 | 0;
          $19 = $3_1 >> $36;
          break label$26;
         }
         if ($9_1) {
          break label$25
         }
         $19 = HEAP32[($7_1 + ($4_1 << 2) | 0) + 476 >> 2] >> 23;
        }
        if (($19 | 0) <= 0) {
         break label$23
        }
        break label$24;
       }
       $19 = 2;
       if ($0_1 >= .5) {
        break label$24
       }
       $19 = 0;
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
          $3_1 = $7_1 + 480 | 0;
          $2_1 = HEAP32[$7_1 + 480 >> 2];
          break label$30;
         }
         $45 = $4_1 & 1;
         $46 = $4_1 & 2147483646;
         $3_1 = 0;
         $2_1 = $40;
         $10_1 = 0;
         while (1) {
          $35 = $2_1 - 4 | 0;
          $5_1 = HEAP32[$35 >> 2];
          $13_1 = 16777215;
          $8_1 = 16777215;
          label$33 : {
           label$34 : {
            label$35 : {
             if (!$10_1) {
              $8_1 = 16777216;
              if (!$5_1) {
               break label$35
              }
             }
             HEAP32[$35 >> 2] = $8_1 - $5_1;
             $5_1 = ($7_1 + ($3_1 << 2) | 0) + 484 | 0;
             $8_1 = HEAP32[$2_1 >> 2];
             break label$34;
            }
            $13_1 = 16777216;
            $5_1 = $2_1;
            $8_1 = HEAP32[$2_1 >> 2];
            if ($8_1) {
             break label$34
            }
            $10_1 = 0;
            $5_1 = 1;
            break label$33;
           }
           HEAP32[$5_1 >> 2] = $13_1 - $8_1;
           $10_1 = 1;
           $5_1 = 0;
          }
          $2_1 = $2_1 + 8 | 0;
          $3_1 = $3_1 + 2 | 0;
          if (($3_1 | 0) != ($46 | 0)) {
           continue
          }
          break;
         };
         if (!$45) {
          break label$28
         }
         $3_1 = ($7_1 + 480 | 0) + ($3_1 << 2) | 0;
         $2_1 = HEAP32[$3_1 >> 2];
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
       HEAP32[$3_1 >> 2] = $5_1 - $2_1;
       $5_1 = 0;
      }
      label$37 : {
       if ($32) {
        break label$37
       }
       $2_1 = 8388607;
       label$38 : {
        switch ($43 | 0) {
        case 1:
         $2_1 = 4194303;
         break;
        case 0:
         break label$38;
        default:
         break label$37;
        };
       }
       $3_1 = ($7_1 + ($4_1 << 2) | 0) + 476 | 0;
       HEAP32[$3_1 >> 2] = $2_1 & HEAP32[$3_1 >> 2];
      }
      $22_1 = $22_1 + 1 | 0;
      if (($19 | 0) != 2) {
       break label$23
      }
      $0_1 = 1.0 - $0_1;
      $19 = 2;
      if ($5_1) {
       break label$23
      }
      $10_1 = ($34 ? $28 : $33 ? $29 : $9_1) + 1023 << 20;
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
        $8_1 = $4_1 - $17_1 | 0;
        $5_1 = $8_1 & 3;
        $3_1 = 0;
        $2_1 = $4_1;
        label$43 : {
         if ($17_1 - $2_1 >>> 0 <= 4294967292) {
          $2_1 = ($4_1 << 2) + $39 | 0;
          $13_1 = $8_1 & -4;
          $8_1 = $13_1;
          while (1) {
           $3_1 = HEAP32[$2_1 >> 2] | (HEAP32[$2_1 + 4 >> 2] | (HEAP32[$2_1 + 8 >> 2] | ($3_1 | HEAP32[$2_1 + 12 >> 2])));
           $2_1 = $2_1 - 16 | 0;
           $8_1 = $8_1 - 4 | 0;
           if ($8_1) {
            continue
           }
           break;
          };
          if (!$5_1) {
           break label$43
          }
          $2_1 = $4_1 - $13_1 | 0;
         }
         $2_1 = ($2_1 << 2) + $31 | 0;
         while (1) {
          $3_1 = $3_1 | HEAP32[$2_1 >> 2];
          $2_1 = $2_1 - 4 | 0;
          $5_1 = $5_1 - 1 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
        }
        if (!$3_1) {
         break label$40
        }
        $2_1 = ($7_1 + ($4_1 << 2) | 0) + 476 | 0;
        while (1) {
         $4_1 = $4_1 - 1 | 0;
         $9_1 = $9_1 - 24 | 0;
         $3_1 = HEAP32[$2_1 >> 2];
         $2_1 = $2_1 - 4 | 0;
         if (!$3_1) {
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
       $8_1 = $2_1 + 1023 << 20;
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, $8_1 | 0);
       $0_1 = $0_1 * +wasm2js_scratch_load_f64();
       label$52 : {
        if ($0_1 >= 16777216.0) {
         $3_1 = ~~($0_1 * 5.9604644775390625e-08);
         HEAP32[($7_1 + 480 | 0) + ($4_1 << 2) >> 2] = ~~(+($3_1 | 0) * -16777216.0 + $0_1);
         $4_1 = $4_1 + 1 | 0;
         $9_1 = $12_1;
         break label$52;
        }
        $3_1 = ~~$0_1;
       }
       HEAP32[($7_1 + 480 | 0) + ($4_1 << 2) >> 2] = $3_1;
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
          $3_1 = $4_1
         } else {
          HEAPF64[($4_1 << 3) + $7_1 >> 3] = $0_1 * +($3_1 | 0);
          if (!$4_1) {
           break label$61
          }
          $0_1 = $0_1 * 5.9604644775390625e-08;
          $3_1 = $4_1 - 1 | 0;
         }
         $5_1 = $3_1 + 1 | 0;
         $2_1 = ($7_1 + ($3_1 << 2) | 0) + 476 | 0;
         $3_1 = ($7_1 + ($3_1 << 3) | 0) - 8 | 0;
         while (1) {
          $6_1 = $0_1 * 5.9604644775390625e-08;
          HEAPF64[$3_1 >> 3] = $6_1 * +HEAP32[$2_1 >> 2];
          HEAPF64[$3_1 + 8 >> 3] = $0_1 * +HEAP32[$2_1 + 4 >> 2];
          $2_1 = $2_1 - 8 | 0;
          $3_1 = $3_1 - 16 | 0;
          $0_1 = $6_1 * 5.9604644775390625e-08;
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
       $8_1 = ($2_1 << 3) + $7_1 | 0;
       while (1) {
        $13_1 = $2_1;
        $10_1 = $4_1 - $2_1 | 0;
        $2_1 = ($10_1 | 0) > ($17_1 | 0) ? $17_1 : $10_1;
        label$66 : {
         if (($2_1 | 0) < 0) {
          $0_1 = 0.0;
          break label$66;
         }
         $3_1 = $2_1 + 1 | 0;
         $5_1 = $3_1 & 3;
         label$68 : {
          if ($2_1 >>> 0 < 3) {
           $20 = 0;
           $0_1 = 0.0;
           break label$68;
          }
          $0_1 = 0.0;
          $2_1 = 0;
          $20 = $3_1 & -4;
          $11_1 = $20;
          while (1) {
           $3_1 = $2_1 + $8_1 | 0;
           $0_1 = HEAPF64[$2_1 + 69752 >> 3] * HEAPF64[$3_1 + 24 >> 3] + (HEAPF64[$2_1 + 69744 >> 3] * HEAPF64[$3_1 + 16 >> 3] + (HEAPF64[$2_1 + 69736 >> 3] * HEAPF64[$3_1 + 8 >> 3] + (HEAPF64[$2_1 + 69728 >> 3] * HEAPF64[$3_1 >> 3] + $0_1)));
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
          $0_1 = HEAPF64[$2_1 + 69728 >> 3] * HEAPF64[$2_1 + $8_1 >> 3] + $0_1;
          $2_1 = $2_1 + 8 | 0;
          $5_1 = $5_1 - 1 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
        }
        HEAPF64[($7_1 + 160 | 0) + ($10_1 << 3) >> 3] = $0_1;
        $8_1 = $8_1 - 8 | 0;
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
        $2_1 = ($7_1 + 160 | 0) + ($4_1 << 3) | 0;
        $0_1 = 0.0;
        $3_1 = $5_1;
        while (1) {
         $0_1 = $0_1 + HEAPF64[$2_1 >> 3];
         $2_1 = $2_1 - 8 | 0;
         $3_1 = $3_1 - 1 | 0;
         if ($3_1) {
          continue
         }
         break;
        };
        $2_1 = $4_1 - $5_1 | 0;
       }
       if ($4_1 >>> 0 < 3) {
        break label$89
       }
       $3_1 = $2_1 - 3 | 0;
       if (!($3_1 & 4)) {
        $5_1 = ($7_1 + 160 | 0) + ($2_1 << 3) | 0;
        $0_1 = $0_1 + HEAPF64[$5_1 >> 3] + HEAPF64[$5_1 - 8 >> 3] + HEAPF64[$5_1 - 16 >> 3] + HEAPF64[$5_1 - 24 >> 3];
        $2_1 = $2_1 - 4 | 0;
       }
       if ($3_1 >>> 0 < 4) {
        break label$89
       }
       $3_1 = $2_1 + 1 | 0;
       $2_1 = ($7_1 + ($2_1 << 3) | 0) + 104 | 0;
       while (1) {
        $0_1 = $0_1 + HEAPF64[$2_1 + 56 >> 3] + HEAPF64[$2_1 + 48 >> 3] + HEAPF64[$2_1 + 40 >> 3] + HEAPF64[$2_1 + 32 >> 3] + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 >> 3];
        $2_1 = $2_1 + -64 | 0;
        $3_1 = $3_1 - 8 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      HEAPF64[$16_1 >> 3] = $19 ? -$0_1 : $0_1;
      $0_1 = HEAPF64[$7_1 + 160 >> 3] - $0_1;
      label$96 : {
       if (($4_1 | 0) <= 0) {
        break label$96
       }
       $3_1 = $4_1 & 3;
       $15_1 = $7_1 + 160 | 0;
       if (($4_1 | 0) >= 4) {
        $8_1 = 1;
        $11_1 = $4_1 - 4 | 0;
        $2_1 = $11_1 >>> 2 | 0;
        label$98 : {
         if ($2_1) {
          $5_1 = $2_1 + 1 & 2147483646;
          $8_1 = $5_1 << 2 | 1;
          $2_1 = $7_1 + 160 | 0;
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
         $2_1 = ($7_1 + 160 | 0) + ($8_1 << 3) | 0;
         $0_1 = $0_1 + HEAPF64[$2_1 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 24 >> 3];
        }
        if (!$3_1) {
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
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      HEAPF64[$16_1 + 8 >> 3] = $19 ? -$0_1 : $0_1;
      global$0 = $7_1 + 560 | 0;
      $2_1 = $22_1 & 7;
      break __inlined_func$23;
     }
     $3_1 = 0;
     $2_1 = $37;
     while (1) {
      $3_1 = $3_1 + 1 | 0;
      $5_1 = HEAP32[$2_1 >> 2];
      $2_1 = $2_1 - 4 | 0;
      if (!$5_1) {
       continue
      }
      break;
     };
     $10_1 = $3_1 + $4_1 | 0;
     $8_1 = ($4_1 + $11_1 << 3) + $38 | 0;
     while (1) {
      $13_1 = $4_1 + $11_1 | 0;
      $4_1 = $4_1 + 1 | 0;
      HEAPF64[($7_1 + 320 | 0) + ($13_1 << 3) >> 3] = HEAP32[($4_1 << 2) + $20 >> 2];
      label$104 : {
       if (($11_1 | 0) <= 0) {
        $0_1 = 0.0;
        break label$104;
       }
       label$106 : {
        if (!$23) {
         $2_1 = 0;
         $0_1 = 0.0;
         break label$106;
        }
        $0_1 = 0.0;
        $2_1 = $24;
        $3_1 = $8_1;
        $5_1 = $15_1;
        while (1) {
         $0_1 = HEAPF64[$2_1 + 8 >> 3] * HEAPF64[$3_1 >> 3] + (HEAPF64[$2_1 >> 3] * HEAPF64[$3_1 + 8 >> 3] + $0_1);
         $2_1 = $2_1 + 16 | 0;
         $3_1 = $3_1 - 16 | 0;
         $5_1 = $5_1 - 2 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
        $2_1 = $15_1;
        if (!$27) {
         break label$104
        }
       }
       $0_1 = HEAPF64[($2_1 << 3) + $24 >> 3] * HEAPF64[($7_1 + 320 | 0) + ($13_1 - $2_1 << 3) >> 3] + $0_1;
      }
      HEAPF64[($4_1 << 3) + $7_1 >> 3] = $0_1;
      $8_1 = $8_1 + 8 | 0;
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
    HEAPF64[$1_1 >> 3] = -$0_1;
    HEAPF64[$1_1 + 8 >> 3] = -HEAPF64[$16_1 + 8 >> 3];
    $2_1 = 0 - $2_1 | 0;
    break label$1;
   }
   HEAPF64[$1_1 >> 3] = $0_1;
   HEAPF64[$1_1 + 8 >> 3] = HEAPF64[$16_1 + 8 >> 3];
  }
  global$0 = $16_1 + 48 | 0;
  return $2_1;
 }

 function $25($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = $1_1;
  $5_1 = $0_1;
  $4_1 = 52;
  $2_1 = $4_1 & 31;
  if (($4_1 & 63) >>> 0 >= 32) {
   $3_1 = $3_1 >>> $2_1 | 0
  } else {
   $3_1 = ((1 << $2_1) - 1 & $3_1) << 32 - $2_1 | $5_1 >>> $2_1
  }
  $4_1 = $3_1 & 2047;
  label$1 : {
   if ($4_1 >>> 0 < 1023) {
    break label$1
   }
   $6_1 = 2;
   if ($4_1 >>> 0 > 1075) {
    break label$1
   }
   $6_1 = 0;
   $5_1 = 0;
   $3_1 = 1;
   $4_1 = 1075 - $4_1 | 0;
   $2_1 = $4_1 & 31;
   if (($4_1 & 63) >>> 0 >= 32) {
    $5_1 = $3_1 << $2_1;
    $7_1 = 0;
   } else {
    $5_1 = (1 << $2_1) - 1 & $3_1 >>> 32 - $2_1 | $5_1 << $2_1;
    $7_1 = $3_1 << $2_1;
   }
   $4_1 = -1;
   $2_1 = $7_1 + $4_1 | 0;
   $3_1 = $5_1;
   $5_1 = $3_1 - 1 | 0;
   $5_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
   if ($0_1 & $2_1 | $1_1 & $5_1) {
    break label$1
   }
   $6_1 = $0_1 & $7_1 | $1_1 & $3_1 ? 1 : 2;
  }
  return $6_1;
 }

 bufferView = HEAPU8;
 initActiveSegments(env);
 function __wasm_memory_size() {
  return buffer.byteLength / 65536 | 0;
 }

 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(Math_imul(newPages, 65536));
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }

 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   },
   "buffer": {
    "get": function () {
     return buffer;
    }

   }
  }),
  "__wasm_call_ctors": $0,
  "get_profile": $16,
  "get_result": $17,
  "solve": $18
 };
}

  const engine = asmFunc({
    abort() { throw new Error('Longley-Rice runtime aborted.'); },
    random_get(offset, length) {
      // The WASI stack protector seeds its guard once on initialization.
      if (!root.crypto?.getRandomValues) return 52;
      root.crypto.getRandomValues(new Uint8Array(engine.memory.buffer, offset, length));
      return 0;
    }
  });
  engine.__wasm_call_ctors();
  const memory = engine.memory.buffer;
  const pfl = new Float64Array(memory, engine.get_profile(), 32768 + 3);
  const result = new Float64Array(memory, engine.get_result(), 5);

  function solve(txHeightM, rxHeightM, frequencyMHz, options) {
    // Vertical polarization, maritime temperate over land, inland ground,
    // median time/location/situation and mobile variability by default.
    const {climate = 6, refractivity = 301, polarization = 1, permittivity = 15,
      conductivity = 0.005, variability = 2, time = 50, location = 50, situation = 50} = options || {};
    const status = engine.solve(txHeightM, rxHeightM, climate, refractivity, frequencyMHz,
      polarization, permittivity, conductivity, variability, time, location, situation);
    if ((status !== 0 && status !== 1) || !Number.isFinite(result[0])) return null;
    return {lossDb: result[0], freeSpaceDb: result[1], mode: result[2], warnings: result[3],
      irregularityM: result[4]};
  }
  root.NTIA_ITM = Object.freeze({pfl, solve});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.NTIA_ITM;
})(globalThis);
