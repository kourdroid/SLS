#!/bin/bash
cat << 'DIFF' > patch.diff
--- src/components/ServicesGrid.tsx
+++ src/components/ServicesGrid.tsx
@@ -21,18 +21,21 @@
           {services.map((service, index) => (
             <div
               key={index}
-              className="bg-white p-10 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-neutral-100 group flex flex-col h-full hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300"
+              className="bg-white p-10 rounded-2xl shadow-sm border border-[var(--color-neutral-100)] group flex flex-col h-full hover:shadow-xl hover:border-transparent transition-all duration-500 relative overflow-hidden isolate"
             >
-              <h3 className="text-2xl font-bold mb-4 text-[#1A1A1A] group-hover:text-[var(--color-primary)] transition-colors">
+              <div className="absolute top-0 left-0 w-0 h-1 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full z-10" />
+              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
+
+              <h3 className="text-2xl font-bold mb-4 text-[var(--color-stone-900)]">
                 {service.title}
               </h3>
-              <p className="text-[#666666] mb-8 flex-grow leading-relaxed">
+              <p className="text-neutral-500 mb-8 flex-grow leading-relaxed group-hover:text-[var(--color-stone-900)] transition-colors duration-300">
                 {service.description}
               </p>

               <Link
                 href={service.link}
-                className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold uppercase tracking-wide text-sm hover:gap-3 transition-all"
+                className="inline-flex items-center gap-3 text-[var(--color-stone-900)] font-bold uppercase tracking-wide text-sm group/link mt-auto"
               >
-                En savoir plus
-                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
-                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
-                </svg>
+                <span className="relative">
+                  En savoir plus
+                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-primary)] transition-all duration-300 group-hover/link:w-full" />
+                </span>
+                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-neutral-100)] text-[var(--color-stone-900)] group-hover/link:bg-[var(--color-primary)] transition-all duration-300 group-hover/link:translate-x-1">
+                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
+                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
+                  </svg>
+                </span>
               </Link>
             </div>
DIFF
patch -p0 < patch.diff
